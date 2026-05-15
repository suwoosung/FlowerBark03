import { useState } from "react";
import clientAxios from "@/lib/clientAxios";
import { ChatMessage } from "@/types/counseling";

export const useConselingChat = () => {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [sessionId, setSessionId] = useState<number | null>(null);

  const sendMessage = async (text: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      text,
      timestamp: Date.now(),
    };

    setChatHistory((prev) => [...prev, newMessage]);

    const { data } = await clientAxios.post("/counseling/chat", {
      sessionId,
      message: text,
    });

    if (sessionId === null && data.sessionId) {
      setSessionId(data.sessionId);
    }

    const aiMessage: ChatMessage = {
      id: `${Date.now()}-assistant`,
      role: "assistant",
      text: data.answer,
      timestamp: Date.now(),
    };

    setChatHistory((prev) => [...prev, aiMessage]);
  };

  return { chatHistory, sendMessage };
};
