"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { RootState } from "@/store/store";
import {
  BoardType,
  createComment,
  deletePost,
  getPostComments,
  getPostDetail,
} from "@/lib/api/communityApi";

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
  userId: string;
  commentCont: string;
}

export default function PostDetail() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const { token } = useSelector((state: RootState) => state.auth);

  const postId = String(params.postId);
  const type: BoardType = searchParams.get("type") === "2" ? "2" : "1";

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentInput, setCommentInput] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchPost = useCallback(async () => {
    try {
      const data = await getPostDetail(postId, type);
      setPost(data);
    } catch (err) {
      console.error("fetchPost error:", err);
    } finally {
      setLoading(false);
    }
  }, [postId, type]);

  const fetchComments = useCallback(async () => {
    try {
      const data = await getPostComments(postId, type);
      setComments(Array.isArray(data) ? data : data.content ?? []);
    } catch (err) {
      console.error("fetchComments error:", err);
    }
  }, [postId, type]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchPost();
    fetchComments();
  }, [fetchPost, fetchComments]);

  const handleComment = async () => {
    if (!commentInput.trim()) return;

    try {
      await createComment(
        postId,
        { commentCont: commentInput },
        token ?? undefined,
        type
      );
      setCommentInput("");
      fetchComments();
    } catch (err) {
      console.error("createComment error:", err);
    }
  };

  const handleDelete = async () => {
    if (!confirm("삭제하시겠습니까?")) return;

    try {
      await deletePost(postId, token ?? undefined, type);
      router.push(`/community?type=${type}`);
    } catch (err) {
      console.error("deletePost error:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-400">
        불러오는 중...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold">게시글</h1>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1">
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden mb-6">
          {post?.imageUrl && (
            <img
              src={
                post.imageUrl.startsWith("http")
                  ? post.imageUrl
                  : `${process.env.NEXT_PUBLIC_API_URL}/test${post.imageUrl}`
              }
              alt="게시글 이미지"
              className="w-full h-56 object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}

          <div className="p-6">
            <h2 className="text-2xl font-bold mb-3">{post?.title}</h2>
            <div className="flex justify-between text-xs text-gray-400 mb-4">
              <span>{post?.username}</span>
              <span>{post?.createdAt?.slice(0, 10)}</span>
              <span>조회 {post?.viewCount ?? 0}</span>
              <span>좋아요 {post?.likeCount ?? 0}</span>
            </div>
            <p className="whitespace-pre-wrap">{post?.content}</p>
          </div>
        </div>

        <div className="flex justify-between mb-8">
          <button
            onClick={() => router.push(`/community?type=${type}`)}
            className="px-5 py-2 border rounded-xl"
          >
            목록
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => router.push(`/community/${postId}/edit?type=${type}`)}
              className="px-5 py-2 border rounded-xl"
            >
              수정
            </button>
            <button
              onClick={handleDelete}
              className="px-5 py-2 bg-red-500 text-white rounded-xl"
            >
              삭제
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border">
          <h3 className="font-bold mb-4">댓글 ({comments.length})</h3>
          <div className="flex flex-col gap-3 mb-6">
            {comments.map((comment) => (
              <div key={comment.commentId} className="bg-gray-50 p-3 rounded-xl">
                <div className="text-sm font-medium">{comment.userId}</div>
                <div className="mt-1">{comment.commentCont}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              className="flex-1 border px-3 py-2 rounded-xl"
              placeholder="댓글 입력"
            />
            <button
              onClick={handleComment}
              className="px-4 bg-blue-500 text-white rounded-xl"
            >
              작성
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
