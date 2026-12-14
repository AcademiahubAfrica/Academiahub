"use client";

import type { OutgoingMessage } from "@/app/_types/messaging";

interface OutgoingBubbleProps {
  message: OutgoingMessage;
  onRetry: (message: OutgoingMessage) => void;
  onDiscard: (localId: number) => void;
}

export default function OutgoingBubble({
  message,
  onRetry,
  onDiscard,
}: OutgoingBubbleProps) {
  return (
    <div className="ml-auto mb-3.5 max-w-[70%] lg:max-w-[48%]">
      <div className="rounded-[15px] bg-primary p-4 text-white opacity-60">
        <p className="font-medium text-[10px] md:text-[16px] leading-[130%] md:leading-5 wrap-break-word">
          {message.content}
        </p>
      </div>

      {message.status === "sending" ? (
        <p className="mt-1 text-right text-xs text-gray-500">Sending…</p>
      ) : (
        <div
          role="alert"
          className="mt-1 flex flex-wrap justify-end gap-x-3 text-xs"
        >
          <span className="text-red-600">{message.error}</span>
          <button
            type="button"
            className="font-medium text-primary underline underline-offset-2"
            onClick={() => onRetry(message)}
          >
            Try again
          </button>
          <button
            type="button"
            className="text-gray-600 underline underline-offset-2"
            onClick={() => onDiscard(message.localId)}
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
}
