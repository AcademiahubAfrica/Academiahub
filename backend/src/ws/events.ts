import { Socket } from "socket.io";
import prisma from "../lib/prisma";
import { sendToUser, getOtherParticipantId } from "./connections";
import {
  MessageSendPayload,
  MessageSendResult,
  ReadMarkPayload,
  TypingPayload,
} from "../types";

// ─── Rate Limiting & Sanitization ───────────────────────

const MAX_MESSAGES_PER_MINUTE = 30;
const MAX_MESSAGE_LENGTH = 5000;
const READ_DEBOUNCE_MS = 5000;

/** Tracks message rate per user: userId → timestamps of recent messages */
const messageRateMap = new Map<string, number[]>();

/**
 * Open read:mark windows: "conversationId:userId" → the newest mark that
 * arrived during the window, or null if none has. Saved when the window ends,
 * because dropping it would leave the last message of a quick exchange unread.
 */
const readWindows = new Map<string, (() => Promise<void>) | null>();

function throttleRead(key: string, save: () => Promise<void>): void {
  if (readWindows.has(key)) {
    readWindows.set(key, save);
    return;
  }

  readWindows.set(key, null);
  void save();
  setTimeout(() => {
    const latest = readWindows.get(key);
    readWindows.delete(key);
    if (latest) throttleRead(key, latest);
  }, READ_DEBOUNCE_MS);
}

function checkMessageRate(userId: string): boolean {
  const now = Date.now();
  const windowStart = now - 60_000;

  let timestamps = messageRateMap.get(userId);
  if (!timestamps) {
    timestamps = [];
    messageRateMap.set(userId, timestamps);
  }

  const filtered = timestamps.filter((t) => t > windowStart);
  messageRateMap.set(userId, filtered);

  if (filtered.length >= MAX_MESSAGES_PER_MINUTE) {
    return false;
  }

  filtered.push(now);
  return true;
}

function stripHtml(str: string): string {
  return str.replace(/<[^>]*>/g, "");
}

// ─── Event Handlers ─────────────────────────────────────

export async function handleMessageSend(
  socket: Socket,
  userId: string,
  payload: MessageSendPayload,
  ack?: (result: MessageSendResult) => void
): Promise<void> {
  /* A client without an ack callback still gets the old uncorrelated event.
     Checked at runtime because the argument comes from the client. */
  const reject = (error: string) => {
    if (typeof ack === "function") ack({ ok: false, error });
    else socket.emit("error", { message: error });
  };

  const { conversationId, content } = payload;

  if (!conversationId || typeof conversationId !== "string") {
    reject("Invalid conversationId");
    return;
  }

  if (!content || typeof content !== "string") {
    reject("Message content is required");
    return;
  }

  const sanitized = stripHtml(content).trim();

  if (sanitized.length === 0 || sanitized.length > MAX_MESSAGE_LENGTH) {
    reject(`Message must be 1–${MAX_MESSAGE_LENGTH} characters`);
    return;
  }

  if (!checkMessageRate(userId)) {
    reject("Rate limit exceeded. Slow down.");
    return;
  }

  try {
    // Verify sender is a participant
    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
      /* Both participants' preference comes back with the conversation rather
         than in a second query. Only the id and the flag, nothing else. */
      include: {
        participantA: { select: { id: true, allowMessages: true } },
        participantB: { select: { id: true, allowMessages: true } },
      },
    });

    if (!conversation) {
      reject("Conversation not found");
      return;
    }

    if (
      conversation.participantAId !== userId &&
      conversation.participantBId !== userId
    ) {
      reject("Forbidden");
      return;
    }

    /* Checked here as well as at conversation creation, so that turning the
       setting off also stops messages in threads that already exist. */
    const recipient =
      conversation.participantAId === userId
        ? conversation.participantB
        : conversation.participantA;

    if (!recipient.allowMessages) {
      reject("This user is not accepting messages");
      return;
    }

    // Persist — senderId always derived from authenticated socket
    const message = await prisma.message.create({
      data: {
        conversationId,
        senderId: userId,
        content: sanitized,
      },
    });

    // Push to both participants
    const recipientId = getOtherParticipantId(conversation, userId);
    sendToUser(recipientId, "message:new", message);
    sendToUser(userId, "message:new", message);

    /* After message:new, so the sender's screen has the real message before it
       drops the "Sending…" one. */
    if (typeof ack === "function") ack({ ok: true, msgId: message.id });

    // Create a notification for the recipient (fire-and-forget)
    try {
      const sender = await prisma.user.findUnique({
        where: { id: userId },
        select: { name: true },
      });

      const notification = await prisma.notification.create({
        data: {
          userId: recipientId,
          type: "MESSAGE",
          message: `${sender?.name ?? "Someone"} sent you a message`,
          actorId: userId,
          link: `/inbox?c=${conversation.id}`,
        },
      });

      sendToUser(recipientId, "notification:new", {
        id: notification.id,
        type: notification.type,
        message: notification.message,
        link: notification.link,
        actorId: notification.actorId,
        createdAt: notification.createdAt.toISOString(),
      });
    } catch (err) {
      console.error("Failed to create message notification:", err);
    }
  } catch (err) {
    console.error("message:send error:", err);
    reject("Failed to send message");
  }
}

export function handleReadMark(
  socket: Socket,
  userId: string,
  payload: ReadMarkPayload
): void {
  const { conversationId, lastMsgId } = payload;

  if (
    !conversationId ||
    typeof conversationId !== "string" ||
    !lastMsgId ||
    typeof lastMsgId !== "string"
  ) {
    socket.emit("error", { message: "Invalid read:mark payload" });
    return;
  }

  throttleRead(`${conversationId}:${userId}`, () =>
    saveReadMark(socket, userId, payload)
  );
}

async function saveReadMark(
  socket: Socket,
  userId: string,
  { conversationId, lastMsgId }: ReadMarkPayload
): Promise<void> {
  try {
    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
    });

    if (!conversation) return;

    if (
      conversation.participantAId !== userId &&
      conversation.participantBId !== userId
    ) {
      return;
    }

    // Verify lastMsgId belongs to this conversation
    const message = await prisma.message.findFirst({
      where: { id: lastMsgId, conversationId },
      select: { id: true },
    });

    if (!message) {
      socket.emit("error", { message: "Message not found in conversation" });
      return;
    }

    await prisma.readReceipt.upsert({
      where: {
        conversationId_userId: { conversationId, userId },
      },
      update: { lastReadMessageId: lastMsgId, readAt: new Date() },
      create: { conversationId, userId, lastReadMessageId: lastMsgId },
    });

    // Both sides: the reader's own tabs use it to clear the unread dot.
    const update = { conversationId, userId, lastMsgId };
    sendToUser(getOtherParticipantId(conversation, userId), "read:update", update);
    sendToUser(userId, "read:update", update);
  } catch (err) {
    console.error("read:mark error:", err);
  }
}

export async function handleTyping(
  socket: Socket,
  userId: string,
  payload: TypingPayload,
  isTyping: boolean
): Promise<void> {
  const { conversationId } = payload;

  if (!conversationId || typeof conversationId !== "string") return;

  try {
    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
    });

    if (!conversation) return;

    if (
      conversation.participantAId !== userId &&
      conversation.participantBId !== userId
    ) {
      return;
    }

    const recipientId = getOtherParticipantId(conversation, userId);
    sendToUser(recipientId, "typing", {
      conversationId,
      userId,
      isTyping,
    });
  } catch (err) {
    console.error("typing error:", err);
  }
}
