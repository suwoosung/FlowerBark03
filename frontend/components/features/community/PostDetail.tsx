"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import clientAxios from "@/lib/clientAxios";

interface Post {
  postId: number;
  title: string;
  content: string;
  username: string;
  createdAt: string;
  viewCount: number;
  likeCount: number;
  imageUrl?: string;
}

interface Comment {
  commentId: number;
  username: string;
  content: string;
  createdAt: string;
}

export default function PostDetail() {
  const router = useRouter();
  const { postId } = useParams();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") ?? "community";
<<<<<<< HEAD
  const { isLoggedIn, token } = useSelector((state: RootState) => state.auth);
=======
  const { isLoggedIn } = useSelector((state: RootState) => state.auth);
>>>>>>> origin/hmh

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentInput, setCommentInput] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, []);

  const fetchPost = async () => {
    try {
      const { data } = await clientAxios.get(`/community/${postId}`);
      setPost(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const { data } = await clientAxios.get(`/community/${postId}/comments`);
      setComments(data.content ?? []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async () => {
    if (!commentInput.trim()) return;
    try {
      await clientAxios.post(
        `/community/${postId}/comments`,
<<<<<<< HEAD
        { content: commentInput },
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
=======
        { content: commentInput }
>>>>>>> origin/hmh
      );
      setCommentInput("");
      fetchComments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!confirm("삭제하시겠습니까?")) return;
    try {
<<<<<<< HEAD
      await clientAxios.delete(`/community/${postId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
=======
      await clientAxios.delete(`/community/${postId}`);
>>>>>>> origin/hmh
      router.push(`/community?tab=${tab}`);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center text-gray-400">불러오는 중...</div>;

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">게시글</h1>
        <p className="text-sm text-gray-400 mt-1">홈 &gt; 게시판 &gt; 게시글</p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1">

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
          {post?.imageUrl && <img src={post.imageUrl} alt="" className="w-full h-56 object-cover" />}
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-3">{post?.title}</h2>
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 text-sm font-bold">
                {post?.username?.[0] ?? "U"}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">{post?.username}</p>
                <p className="text-xs text-gray-400">{post?.createdAt?.slice(0, 10)}</p>
              </div>
              <div className="ml-auto flex items-center gap-3 text-xs text-gray-400">
                <span>👁 {post?.viewCount ?? 0}</span>
                <span>❤️ {post?.likeCount ?? 0}</span>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{post?.content}</p>
          </div>
        </div>

        <div className="flex gap-2 justify-between mb-8">
          <button
            onClick={() => router.push(`/community?tab=${tab}`)}
            className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
          >
            ← 목록으로
          </button>
          {isLoggedIn && (
            <div className="flex gap-2">
              <button
                onClick={() => router.push(`/community/${postId}/edit`)}
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
              >
                수정
              </button>
              <button
                onClick={handleDelete}
                className="px-5 py-2.5 rounded-xl bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition"
              >
                삭제
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6" id="comments">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            댓글 <span className="text-blue-500">{comments.length}</span>
          </h3>
          <div className="flex flex-col gap-3 mb-6">
            {comments.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-4">첫 댓글을 남겨보세요!</p>
            ) : (
              comments.map((c) => (
                <div key={c.commentId} className="flex gap-3 p-3 rounded-xl bg-gray-50">
                  <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 text-xs font-bold shrink-0">
                    {c.username?.[0] ?? "U"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium text-gray-700">{c.username}</p>
                      <p className="text-xs text-gray-400">{c.createdAt?.slice(0, 10)}</p>
                    </div>
                    <p className="text-sm text-gray-600">{c.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          {isLoggedIn && (
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="댓글을 입력하세요"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleComment()}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
              />
              <button
                onClick={handleComment}
                className="px-5 py-2.5 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition"
              >
                작성 완료
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
