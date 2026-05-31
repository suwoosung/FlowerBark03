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
  userNo?: number;  // ✅ 추가 — 수정/삭제 버튼 노출 제어용
}

interface Comment {
  commentId: number;
  userId: string;
  commentCont: string;
}

const getImageSrc = (imageUrl?: string) => {
  if (!imageUrl) return "";
  if (imageUrl.startsWith("http")) return imageUrl;

  const rawUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081/api";
  const apiBase = rawUrl.replace(/\/+$/, "");
  const base = apiBase.endsWith("/api") ? apiBase : `${apiBase}/api`;
  let path = imageUrl.replace(/\\/g, "/");

  path = path
    .replace("/images/community/community", "/uploads/community")
    .replace("/images/community", "/uploads/community")
    .replace("/uploads/uploads", "/uploads")
    .replace(/\/{2,}/g, "/");

  if (!path.startsWith("/uploads")) {
    path = `/uploads${path.startsWith("/") ? "" : "/"}${path}`;
  }

  const hasApi = base.endsWith("/api") || path.startsWith("/api");
  const contextPath = hasApi ? "" : "/api";

  return `${base}${contextPath}${path}`;
};

export default function PostDetail() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const { user } = useSelector((state: RootState) => state.auth);

  const userNo = user?.id;                                      // USER_NO
  const role = user?.roleId === 2 ? "ROLE_ADMIN" : "ROLE_USER"; // roleId 2 = 관리자

  const postId = String(params.postId);
  const type: BoardType = searchParams.get("type") === "2" ? "2" : "1";

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentInput, setCommentInput] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ 수정/삭제 버튼 노출 조건
  const isAdmin = role === "ROLE_ADMIN";
  const isOwner = post?.userNo === userNo;
  const isNews = type === "2";
  const canEdit = isNews ? isAdmin : isAdmin || isOwner;
  const canDelete = isNews ? isAdmin : isAdmin || isOwner;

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
    fetchPost();
    fetchComments();
  }, [fetchPost, fetchComments]);

  const handleComment = async () => {
    if (!commentInput.trim()) return;

    try {
      await createComment(postId, { commentCont: commentInput }, type); // ✅ token 제거
      setCommentInput("");
      fetchComments();
    } catch (err) {
      console.error("createComment error:", err);
    }
  };

  const handleDelete = async () => {
    if (!confirm("삭제하시겠습니까?")) return;

    try {
      await deletePost(postId, type); // ✅ token 제거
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
        <h1 className="text-2xl font-bold" data-i18n="post">게시글</h1>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1">
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden mb-6">
          {post?.imageUrl && (
            <div className="w-full h-auto max-h-[500px] overflow-hidden bg-gray-50 flex items-center justify-center border-b">
              <img
                src={getImageSrc(post.imageUrl)}
                alt="게시글 이미지"
                className="w-full h-auto object-cover"
                onError={(e) => {
                  console.error("상세 페이지 이미지 로드 실패 주소:", e.currentTarget.src);
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          )}

          <div className="p-6">
            <h2 className="text-2xl font-bold mb-3" data-realtime-translate>
              {post?.title}
            </h2>
            <div className="flex justify-between text-xs text-gray-400 mb-4">
              <span>{post?.username}</span>
              <span>{post?.createdAt?.slice(0, 10)}</span>
              <span><span data-i18n="views">조회</span> {post?.viewCount ?? 0}</span>
              <span><span data-i18n="like">좋아요</span> {post?.likeCount ?? 0}</span>
            </div>
            <p className="whitespace-pre-wrap" data-realtime-translate>
              {post?.content}
            </p>
          </div>
        </div>

        <div className="flex justify-between mb-8">
          <button
            onClick={() => router.push(`/community?type=${type}`)}
            className="px-5 py-2 border rounded-xl"
          >
            <span data-i18n="list">목록</span>
          </button>

          {/* ✅ 권한 있는 사용자에게만 수정/삭제 버튼 표시 */}
          <div className="flex gap-2">
            {canEdit && (
              <button
                onClick={() =>
                  router.push(`/community/${postId}/edit?type=${type}`)
                }
                className="px-5 py-2 border rounded-xl"
              >
                <span data-i18n="edit">수정</span>
              </button>
            )}
            {canDelete && (
              <button
                onClick={handleDelete}
                className="px-5 py-2 bg-red-500 text-white rounded-xl"
              >
                <span data-i18n="delete">삭제</span>
              </button>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border">
          <h3 className="font-bold mb-4">
            <span data-i18n="comments">댓글</span> ({comments.length})
          </h3>
          <div className="flex flex-col gap-3 mb-6">
            {comments.map((comment) => (
              <div key={comment.commentId} className="bg-gray-50 p-3 rounded-xl">
                <div className="text-sm font-medium">{comment.userId}</div>
                <div className="mt-1" data-realtime-translate>
                  {comment.commentCont}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              className="flex-1 border px-3 py-2 rounded-xl"
              placeholder="댓글 입력"
              data-i18n-placeholder="commentInput"
            />
            <button
              onClick={handleComment}
              className="px-4 bg-blue-500 text-white rounded-xl"
            >
              <span data-i18n="submit">작성</span>
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}