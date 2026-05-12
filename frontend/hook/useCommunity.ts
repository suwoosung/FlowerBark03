import { useState } from 'react';
import { Post } from '@/types/community';

export const useCommunity = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const fetchPosts = async () => {
    try {
      const response = await fetch(`${API_URL}/api/v1/posts`);
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error("게시글 로딩 실패", error);
    }
  };

  const createPost = async (postData: Partial<Post>) => {
    await fetch(`${API_URL}/api/v1/posts`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}` 
      },
      body: JSON.stringify(postData),
    });
  };

  return { posts, fetchPosts, createPost };
};