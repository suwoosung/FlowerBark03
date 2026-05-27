"use client";

import { Message } from "./ChatBot";

interface Props {
  message: Message;
}

export default function ChatMessageItem({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`flex items-end gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {/* 아바타 */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
          AI
        </div>
      )}

      {/* 말풍선 */}
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-blue-500 text-white rounded-br-sm"
            : "bg-gray-100 text-gray-800 rounded-bl-sm"
        }`}
        {...(!isUser ? { "data-realtime-translate": true } : { "data-no-translate": true })}
      >
        {message.content}
      </div>

      {/* 시간 */}
      <span className="text-xs text-gray-300 shrink-0">
        {message.createdAt?.slice(11, 16)}
      </span>
    </div>
  );
}