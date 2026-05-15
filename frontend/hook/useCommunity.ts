import { useState } from 'react';
import { Post } from '@/types/community';
<<<<<<< HEAD

export const useCommunity = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const fetchPosts = async () => {
    try {
      const response = await fetch(`${API_URL}/api/v1/posts`);
      const data = await response.json();
=======
import clientAxios from '@/lib/clientAxios';

export const useCommunity = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  const fetchPosts = async () => {
    try {
      const { data } = await clientAxios.get('/posts');
>>>>>>> origin/hmh
      setPosts(data);
    } catch (error) {
      console.error("게시글 로딩 실패", error);
    }
  };

  const createPost = async (postData: Partial<Post>) => {
<<<<<<< HEAD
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
=======
    await clientAxios.post('/posts', postData);
  };

  return { posts, fetchPosts, createPost };
};
>>>>>>> origin/hmh
