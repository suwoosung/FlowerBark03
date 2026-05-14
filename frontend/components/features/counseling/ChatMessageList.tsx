"use client";

import { useEffect, useRef } from "react";
import { Message } from "./ChatBot";
import ChatMessageItem from "./ChatMessageItem";

interface Props {
  messages: Message[];
  loading?: boolean;
}

export default function ChatMessageList({ messages, loading }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // 새 메시지 올 때마다 자동 스크롤
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto py-4 space-y-4">
      {messages.map((msg) => (
        <ChatMessageItem key={msg.id} message={msg} />
      ))}

      {/* AI 로딩 중 표시 */}
      {loading && (
        <div className="flex items-end gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
            AI
          </div>
          <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-sm">
            <span className="flex gap-1">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
            </span>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}