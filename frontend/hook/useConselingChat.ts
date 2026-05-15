<<<<<<< HEAD
import { useState } from 'react';
import { ChatMessage } from '@/types/counseling';
=======
import { useState } from "react";
import clientAxios from "@/lib/clientAxios";
import { ChatMessage } from "@/types/counseling";
>>>>>>> origin/hmh

export const useConselingChat = () => {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [sessionId, setSessionId] = useState<number | null>(null);

<<<<<<< HEAD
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
=======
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
>>>>>>> origin/hmh

    if (sessionId === null && data.sessionId) {
      setSessionId(data.sessionId);
    }

    const aiMessage: ChatMessage = {
<<<<<<< HEAD
      id: Date.now().toString() + '-assistant',
      role: 'assistant',
=======
      id: `${Date.now()}-assistant`,
      role: "assistant",
>>>>>>> origin/hmh
      text: data.answer,
      timestamp: Date.now(),
    };

<<<<<<< HEAD
    setChatHistory(prev => [...prev, aiMessage]);
  };
  
  return { chatHistory, sendMessage };
};
=======
    setChatHistory((prev) => [...prev, aiMessage]);
  };

  return { chatHistory, sendMessage };
};
>>>>>>> origin/hmh
