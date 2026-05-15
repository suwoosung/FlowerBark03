import { useState } from 'react';
import { Post } from '@/types/community';
import clientAxios from '@/lib/clientAxios';

export const useCommunity = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  const fetchPosts = async () => {
    try {
      const { data } = await clientAxios.get('/posts');
      setPosts(data);
    } catch (error) {
      console.error("게시글 로딩 실패", error);
    }
  };

  const createPost = async (postData: Partial<Post>) => {
    await clientAxios.post('/posts', postData);
  };

  return { posts, fetchPosts, createPost };
};
