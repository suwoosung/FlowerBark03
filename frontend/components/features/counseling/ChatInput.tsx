"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

interface Props {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: Props) {
  const [input, setInput] = useState("");
  const lang = useSelector((state: RootState) => state.settings?.lang ?? "ko");

  const handleSend = () => {
    if (!input.trim() || disabled) return;
    onSend(input.trim());
    setInput("");
  };

  return (
    <div className="flex gap-2 py-4 border-t border-gray-200 bg-white">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        placeholder={lang === "jp" ? "メッセージを入力してください..." : "메시지를 입력하세요..."}
        disabled={disabled}
        className="flex-1 px-4 py-3 rounded-2xl border border-gray-200 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:opacity-50 transition"
        data-no-translate
      />
      <button
        onClick={handleSend}
        disabled={disabled || !input.trim()}
        className="px-5 py-3 bg-blue-500 text-white rounded-2xl text-sm font-bold hover:bg-blue-600 disabled:opacity-40 transition"
        data-realtime-translate
      >
        전송
      </button>
    </div>
  );
}