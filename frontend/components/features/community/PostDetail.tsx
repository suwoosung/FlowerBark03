"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import Button from "@/components/common/Button";

interface Post {
  postId: number;
  title: string;
  content: string;
  username: string;
  createdAt: string;
  viewCount: number;
}

interface Props {
  postId: string;
}

export default function PostDetail({ postId }: Props) {
  const router = useRouter();
  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [postId]);

  const fetchPost = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/community/${postId}`
      );
      const data = await response.json();
      setPost(data);
    } catch (err) {
      console.error("게시글 로딩 실패", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("게시글을 삭제하시겠습니까?")) return;
    try {
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/community/${postId}`,
        { method: "DELETE" }
      );
      router.push("/community");
    } catch (err) {
      console.error("게시글 삭제 실패", err);
    }
  };

  if (loading) return <div className="text-center py-20 text-gray-400">로딩 중...</div>;
  if (!post) return <div className="text-center py-20 text-gray-400">게시글을 찾을 수 없습니다.</div>;

  const isAuthor = isLoggedIn && user?.nickname === post.username;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white rounded-xl shadow p-6">
        {/* 헤더 */}
        <div className="border-b pb-4 mb-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{post.title}</h1>
          <div className="flex items-center justify-between text-sm text-gray-400">
            <div className="flex gap-4">
              <span>작성자: {post.username}</span>
              <span>{post.createdAt?.slice(0, 10)}</span>
              <span>조회 {post.viewCount}</span>
            </div>
            {isAuthor && (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => router.push(`/community/${postId}/edit`)}
                >
                  수정
                </Button>
                <Button variant="ghost" onClick={handleDelete}>
                  삭제
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* 본문 */}
        <div className="min-h-[200px] text-gray-700 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </div>
      </div>

      {/* 목록으로 */}
      <div className="mt-4">
        <Button variant="outline" onClick={() => router.push("/community")}>
          목록으로
        </Button>
      </div>
    </div>
  );
}