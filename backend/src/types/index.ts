import { Conversation } from "../generated/prisma";

// ─── Augment Express Request globally ───────────────────

declare global {
  namespace Express {
    interface Request {
      userId: string;
      conversation?: Conversation;
    }
  }
}

// ─── Socket.IO Event Types ──────────────────────────────

// Client → Server
export interface MessageSendPayload {
  conversationId: string;
  content: string;
}

export interface ReadMarkPayload {
  conversationId: string;
  lastMsgId: string;
}

export interface TypingPayload {
  conversationId: string;
}

/** Answer to one message:send, so the sender knows what became of it. */
export type MessageSendResult =
  | { ok: true; msgId: string }
  | { ok: false; error: string };

// Server → Client
export interface PresenceSyncPayload {
  onlineUserIds: string[];
}
