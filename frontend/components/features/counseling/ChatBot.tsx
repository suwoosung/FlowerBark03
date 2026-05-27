"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import ChatMessageList from "./ChatMessageList";
import ChatInput from "./ChatInput";
import clientAxios from "@/lib/clientAxios";
import { RootState } from "@/store/store";

export interface Message {
  id: number;
  role: "user" | "ai";
  content: string;
  createdAt: string;
}

export default function ChatBot() {
  const lang = useSelector((state: RootState) => state.settings?.lang ?? "KR");

  const getWelcomeMessage = () =>
    lang === "jp"
      ? "こんにちは！何でもお気軽にご質問ください 😊"
      : "안녕하세요! 무엇이든 물어보세요 😊";

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "ai",
      content: getWelcomeMessage(),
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
      const recentMessages = messages
        .filter((msg) => msg.id !== 0)
        .slice(-10)
        .map((msg) => ({
          role: msg.role === "ai" ? "assistant" : "user",
          content: msg.content,
        }));

      const { data } = await clientAxios.post("/counseling/chat", {
        message: text,
        recent_messages: recentMessages,
        lang: lang === "jp" ? "jp" : "ko", // ← 언어 전달
      });

      const aiMsg: Message = {
        id: Date.now() + 1,
        role: "ai",
        content: data.reply ?? data.answer ?? (lang === "jp" ? "応答を受け取れませんでした。" : "응답을 받을 수 없습니다."),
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
          content: lang === "jp"
            ? "エラーが発生しました。もう一度お試しください。"
            : "오류가 발생했습니다. 다시 시도해 주세요.",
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
}