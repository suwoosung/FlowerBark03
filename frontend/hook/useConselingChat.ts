import { useState } from 'react';
import { ChatMessage } from '@/types/counseling';

export const useConselingChat = () => {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [sessionId, setSessionId] = useState<number | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const sendMessage = async (text: string) => {
    const newMessage: ChatMessage = { 
      id: Date.now().toString(), 
      role: 'user', 
      text, 
      timestamp: Date.now() 
    };

    setChatHistory(prev => [...prev, newMessage]);

    const response = await fetch(`${API_URL}/counseling/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        sessionId,
        message: text 
      }),
    });
    
    const data = await response.json();

    if (sessionId === null && data.sessionId) {
      setSessionId(data.sessionId);
    }

    const aiMessage: ChatMessage = {
      id: Date.now().toString() + '-assistant',
      role: 'assistant',
      text: data.answer,
      timestamp: Date.now(),
    };

    setChatHistory(prev => [...prev, aiMessage]);
  };
  
  return { chatHistory, sendMessage };
};