"use client";

import { useState } from "react";
<<<<<<< HEAD
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
=======
>>>>>>> origin/hmh
import ChatMessageList from "./ChatMessageList";
import ChatInput from "./ChatInput";
import clientAxios from "@/lib/clientAxios";

export interface Message {
  id: number;
  role: "user" | "ai";
  content: string;
  createdAt: string;
}

export default function ChatBot() {
<<<<<<< HEAD
  const { token } = useSelector((state: RootState) => state.auth);
=======
>>>>>>> origin/hmh
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "ai",
      content: "안녕하세요! 무엇이든 물어보세요 😊",
      createdAt: new Date().toISOString(),
    },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      role: "user",
      content: text,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
<<<<<<< HEAD
      const { data } = await clientAxios.post(
        "/counseling/chat",
        { message: text },
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );
=======
      const { data } = await clientAxios.post("/counseling/chat", {
        message: text,
      });
>>>>>>> origin/hmh

      const aiMsg: Message = {
        id: Date.now() + 1,
        role: "ai",
        content: data.reply ?? data.answer ?? "응답을 받을 수 없습니다.",
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error("챗봇 오류", err);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "ai",
          content: "오류가 발생했습니다. 다시 시도해 주세요.",
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-2xl mx-auto px-4">
      <ChatMessageList messages={messages} loading={loading} />
      <ChatInput onSend={handleSend} disabled={loading} />
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
