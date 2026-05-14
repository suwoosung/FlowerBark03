export interface Post {
  id: string;
  authorId: string;
  authorNickname: string;
  title: string;
  content: string;
  category: 'free' | 'qna' | 'info';
  viewCount: number;
  likeCount: number;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
}