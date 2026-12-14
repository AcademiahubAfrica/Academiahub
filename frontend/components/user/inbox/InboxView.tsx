"use client";
import { useCallback, useEffect, useMemo, useRef } from "react";
import ConversationList from "./ConversationList";
import ChatThread from "./ChatThread";
import { useSearchParams, useRouter } from "next/navigation";
import { useConversations, useOutbox } from "@/lib/messaging/hooks";
import ErrorState from "./ErrorState";
import EmptyConversation from "./EmptyConversation";
import EmptyChatThread from "./EmptyChatThread";

const InboxView = () => {
  const { data, isLoading, isError, error, refetch } = useConversations();
  const { outbox, send, retry, discard } = useOutbox();
  /* Unsent text per conversation. A ref, because only the input that is open
     needs to render it. */
  const draftsRef = useRef(new Map<string, string>());
  const getDraft = useCallback(
    (id: string) => draftsRef.current.get(id) ?? "",
    [],
  );
  const saveDraft = useCallback((id: string, text: string) => {
    draftsRef.current.set(id, text);
  }, []);
  const searchParams = useSearchParams();
  const conversationId = searchParams.get("c");
  const router = useRouter();

  const selectedConversation = useMemo(
    () => data?.find((conversation) => conversation.id === conversationId),
    [data, conversationId],
  );

  useEffect(() => {
    if (isError && error?.message?.includes("403")) {
      router.replace("/");
    }
  }, [isError, error, router]);

  if (isLoading) {
    return null;
  }
  if (isError) {
    return <ErrorState error={error} onRetry={refetch} />;
  }
  if (!data || data?.length === 0) return <EmptyConversation />;

  /* One list and one thread, hidden with CSS on small screens. Rendering a
     second thread per breakpoint would leave a hidden one that never scrolls
     and so marks everything read. */
  return (
    <section className="flex h-full overflow-hidden">
      <div
        className={`${conversationId ? "hidden md:block" : "block"} w-full md:w-87.5 md:shrink-0 h-full overflow-hidden`}
      >
        <ConversationList conversations={data} selectedId={conversationId} />
      </div>
      <div
        className={`${conversationId ? "block" : "hidden md:block"} flex-1 min-w-0 h-full min-h-0`}
      >
        {!conversationId ? (
          <EmptyChatThread />
        ) : (
          <ChatThread
            // Scroll position and unread count belong to one conversation.
            key={conversationId}
            conversationId={conversationId}
            conversation={selectedConversation}
            outbox={outbox.filter((m) => m.conversationId === conversationId)}
            onSend={send}
            onRetry={retry}
            onDiscard={discard}
            getDraft={getDraft}
            saveDraft={saveDraft}
          />
        )}
      </div>
    </section>
  );
};

export default InboxView;
