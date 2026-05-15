import { useState } from "react";
import clientAxios from "@/lib/clientAxios";
import { ChatMessage } from "@/types/counseling";

export const useConselingChat = () => {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const sendMessage = async (text: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      text,
      timestamp: Date.now(),
    };

    setChatHistory((prev) => [...prev, newMessage]);

    const { data: botReply } = await clientAxios.post("/counsel/chat", {
      message: text,
    });

    setChatHistory((prev) => [...prev, botReply]);
  };

  return { chatHistory, sendMessage };
};
