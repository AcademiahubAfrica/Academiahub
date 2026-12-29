"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  useQuery,
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useSocket } from "@/app/_contexts/SocketContext";
import { whenConnected } from "@/lib/messaging/socketManager";
import {
  fetchConversations,
  createConversation,
  fetchMessages,
  searchUsers,
} from "@/lib/messaging/api";
import type {
  ConversationListItem,
  MessagePage,
  MessageNewPayload,
  OutgoingMessage,
  TypingEventPayload,
  UserSearchResult,
  Conversation,
} from "@/app/_types/messaging";

// ─── useConversations ──────────────────────────────────────────────────

export function useConversations() {
  const { socket } = useSocket();
  const queryClient = useQueryClient();
  const hasConnectedRef = useRef(false);

  const query = useQuery<ConversationListItem[]>({
    queryKey: ["conversations"],
    queryFn: fetchConversations,
  });

  // Auto-invalidate when a new message arrives
  useEffect(() => {
    if (!socket) return;

    // Anything sent while the socket was down was never pushed to us.
    if (hasConnectedRef.current) {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    }
    hasConnectedRef.current = true;

    const onNewMessage = ({ conversationId }: MessageNewPayload) => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
      /* The open thread shows it live. Other threads only need to know their
         cached history is out of date for when they are opened. */
      queryClient.invalidateQueries({
        queryKey: ["messages", conversationId],
        refetchType: "none",
      });
    };

    // Sent once a read mark is saved, which is when the unread dot can go.
    const onReadUpdate = () => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    };

    socket.on("message:new", onNewMessage);
    socket.on("read:update", onReadUpdate);
    return () => {
      socket.off("message:new", onNewMessage);
      socket.off("read:update", onReadUpdate);
    };
  }, [socket, queryClient]);

  return query;
}

// ─── useMessages ───────────────────────────────────────────────────────

export function useMessages(conversationId: string | null) {
  return useInfiniteQuery<MessagePage>({
    queryKey: ["messages", conversationId],
    queryFn: ({ pageParam }) =>
      fetchMessages(conversationId!, pageParam as string | undefined),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: !!conversationId,
  });
}

// ─── useUserSearch ─────────────────────────────────────────────────────

export function useUserSearch(query: string) {
  return useQuery<UserSearchResult[]>({
    queryKey: ["userSearch", query],
    queryFn: () => searchUsers(query),
    enabled: query.length >= 3,
  });
}

// ─── useCreateConversation ─────────────────────────────────────────────

export function useCreateConversation() {
  const queryClient = useQueryClient();

  return useMutation<Conversation, Error, string>({
    mutationFn: (recipientId) => createConversation(recipientId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
}

// ─── useOutbox ─────────────────────────────────────────────────────────

const SEND_TIMEOUT_MS = 10_000;

/**
 * Messages on their way out, across all conversations.
 *
 * Lives in the inbox rather than in a thread, so a failure is still there when
 * the user comes back to the conversation it happened in.
 */
export function useOutbox() {
  const queryClient = useQueryClient();
  const [outbox, setOutbox] = useState<OutgoingMessage[]>([]);
  const nextIdRef = useRef(1);

  const discard = useCallback((localId: number) => {
    setOutbox((prev) => prev.filter((m) => m.localId !== localId));
  }, []);

  const deliver = useCallback(
    async (localId: number, conversationId: string, content: string) => {
      const fail = (error: string) =>
        setOutbox((prev) =>
          prev.map((m) =>
            m.localId === localId ? { ...m, status: "failed", error } : m,
          ),
        );

      const socket = await whenConnected(SEND_TIMEOUT_MS);
      if (!socket) {
        fail("You're offline");
        return;
      }

      try {
        const result = await socket
          .timeout(SEND_TIMEOUT_MS)
          .emitWithAck("message:send", { conversationId, content });

        if (result.ok) discard(localId);
        else fail(result.error);
      } catch {
        /* No answer is not a no: the message may have been saved before the
           connection dropped. Reload the thread so the user can see whether it
           arrived before sending it twice. */
        fail("Couldn't confirm this was sent");
        queryClient.invalidateQueries({
          queryKey: ["messages", conversationId],
        });
      }
    },
    [discard, queryClient],
  );

  const send = useCallback(
    (conversationId: string, content: string) => {
      const localId = nextIdRef.current++;
      setOutbox((prev) => [
        ...prev,
        { localId, conversationId, content, status: "sending" },
      ]);
      void deliver(localId, conversationId, content);
    },
    [deliver],
  );

  const retry = useCallback(
    ({ localId, conversationId, content }: OutgoingMessage) => {
      setOutbox((prev) =>
        prev.map((m) =>
          m.localId === localId
            ? { localId, conversationId, content, status: "sending" }
            : m,
        ),
      );
      void deliver(localId, conversationId, content);
    },
    [deliver],
  );

  return { outbox, send, retry, discard };
}

// ─── useTyping ─────────────────────────────────────────────────────────

export function useTyping(conversationId: string | null) {
  const { socket } = useSocket();
  const stopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isTypingRef = useRef(false);

  const startTyping = useCallback(() => {
    if (!socket || !conversationId || isTypingRef.current) return;

    isTypingRef.current = true;
    socket.emit("typing:start", { conversationId });

    // Auto-stop after 3 seconds
    stopTimerRef.current = setTimeout(() => {
      isTypingRef.current = false;
      socket.emit("typing:stop", { conversationId });
    }, 3000);
  }, [socket, conversationId]);

  const stopTyping = useCallback(() => {
    if (!socket || !conversationId || !isTypingRef.current) return;

    if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
    isTypingRef.current = false;
    socket.emit("typing:stop", { conversationId });
  }, [socket, conversationId]);

  // Clean up on conversation change or unmount
  useEffect(() => {
    return () => {
      if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
      isTypingRef.current = false;
    };
  }, [conversationId]);

  return { startTyping, stopTyping };
}

// ─── useRemoteTyping ───────────────────────────────────────────────────

export function useRemoteTyping(conversationId: string | null) {
  const { socket } = useSocket();
  const [isTyping, setIsTyping] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!socket || !conversationId) return;

    const onTyping = (payload: TypingEventPayload) => {
      if (payload.conversationId !== conversationId) return;

      setIsTyping(payload.isTyping);

      // Auto-clear after 4 seconds if no stop event
      if (timerRef.current) clearTimeout(timerRef.current);
      if (payload.isTyping) {
        timerRef.current = setTimeout(() => setIsTyping(false), 4000);
      }
    };

    socket.on("typing", onTyping);
    return () => {
      socket.off("typing", onTyping);
      if (timerRef.current) clearTimeout(timerRef.current);
      setIsTyping(false);
    };
  }, [socket, conversationId]);

  return isTyping;
}

// ─── useNewMessages ────────────────────────────────────────────────────

export function useNewMessages(conversationId: string | null) {
  const { socket } = useSocket();
  const [messages, setMessages] = useState<MessageNewPayload[]>([]);
  const [prevConversationId, setPrevConversationId] = useState(conversationId);

  // STRIDE #7: Clear on conversation change (adjusting state during render)
  if (prevConversationId !== conversationId) {
    setPrevConversationId(conversationId);
    setMessages([]);
  }

  useEffect(() => {
    if (!socket || !conversationId) return;

    const onNewMessage = (payload: MessageNewPayload) => {
      if (payload.conversationId !== conversationId) return;
      setMessages((prev) =>
        prev.some((m) => m.id === payload.id) ? prev : [...prev, payload]
      );
    };

    socket.on("message:new", onNewMessage);
    return () => {
      socket.off("message:new", onNewMessage);
    };
  }, [socket, conversationId]);

  return messages;
}

// ─── useReadMark ───────────────────────────────────────────────────────

export function useReadMark() {
  const { socket } = useSocket();

  const markRead = useCallback(
    (conversationId: string, lastMsgId: string) => {
      // STRIDE #5: Only emit when tab is focused
      if (!socket || !document.hasFocus()) return;
      socket.emit("read:mark", { conversationId, lastMsgId });
    },
    [socket],
  );

  return { markRead };
}