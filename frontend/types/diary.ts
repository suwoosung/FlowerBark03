export interface Diary {
  diaryId: number;
  title: string;
  content: string;
  weather: string | null;  // ✅ 추가
  mood: string | null;     // ✅ 추가
  createdAt: string;
  updatedAt: string | null;
}