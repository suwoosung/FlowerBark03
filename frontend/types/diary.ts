export type EmotionType = 'happy' | 'sad' | 'angry' | 'calm' | 'anxious';

export interface DiaryEntry {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  content: string;
  emotion: EmotionType;
  imageUrl?: string;
  isPrivate: boolean;
}