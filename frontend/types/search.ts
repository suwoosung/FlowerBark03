export interface SearchResult {
  type: "COMMUNITY" | "DIARY";
  id: number;
  title: string;
  content: string;
  createDate: string;
  userNo: number;
  userName: string;
  thumbPath: string | null;
}