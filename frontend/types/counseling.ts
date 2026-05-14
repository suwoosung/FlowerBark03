export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: number;
}

export interface CounselingSession {
  sessionId: string;
  startTime: string;
  summary?: string;
  messages: ChatMessage[];
}