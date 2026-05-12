import { useState } from 'react';
import { ChatMessage } from '@/types/counseling';

export const useConselingChat = () => {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const sendMessage = async (text: string) => {
    const newMessage: ChatMessage = { id: Date.now().toString(), role: 'user', text, timestamp: Date.now() };
    setChatHistory(prev => [...prev, newMessage]);

    const response = await fetch(`${API_URL}/api/v1/counsel/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text }),
    });
    const botReply = await response.json();
    setChatHistory(prev => [...prev, botReply]);
  };

  return { chatHistory, sendMessage };
};