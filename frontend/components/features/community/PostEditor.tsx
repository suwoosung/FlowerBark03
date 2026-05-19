"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { RootState } from "@/store/store";
import {
  BoardType,
  createPost,
  getPostDetail,
  updatePost,
} from "@/lib/api/communityApi";

interface Props {
  mode: "create" | "edit";
  postId?: string;
}

const getImageSrc = (imageUrl: string) =>
  imageUrl.startsWith("blob:") || imageUrl.startsWith("http")
    ? imageUrl
    : `${process.env.NEXT_PUBLIC_API_URL}/api${imageUrl}`;

export default function PostEditor({ mode, postId }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { token } = useSelector((state: RootState) => state.auth);

  const type: BoardType = searchParams.get("type") === "2" ? "2" : "1";
  const safePostId = postId ?? null;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPost = useCallback(async () => {
    if (!safePostId) return;

    try {
      const data = await getPostDetail(safePostId, type);
      setTitle(data.title || "");
      setContent(data.content || "");
      setPreview(data.imageUrl || null);
    } catch (err) {
      console.error("fetchPost error:", err);
      setError("게시글을 불러올 수 없습니다.");
    }
  }, [safePostId, type]);

  useEffect(() => {
    if (mode !== "edit") return;

    if (!safePostId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setError("잘못된 접근입니다.");
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchPost();
  }, [mode, safePostId, fetchPost]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    setPreview(selected ? URL.createObjectURL(selected) : null);
  };

  const handleSubmit = async () => {
    if (!title.trim() || !content.trim()) {
      setError("제목과 내용을 입력해 주세요.");
      return;
    }

    if (mode === "edit" && !safePostId) {
      setError("postId가 없습니다.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      formData.append("type", type === "2" ? "news" : "community");
      if (file) formData.append("image", file);

      if (mode === "create") {
        await createPost(formData, token ?? undefined, type);
        router.push(`/community?type=${type}`);
      } else if (safePostId) {
        await updatePost(safePostId, formData, token ?? undefined, type);
        router.push(`/community/${safePostId}?type=${type}`);
      }
    } catch (err) {
      console.error("savePost error:", err);
      setError(err instanceof Error ? err.message : "처리 실패");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          {mode === "create" ? "게시글 작성" : "게시글 수정"}
        </h1>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목"
            className="w-full px-4 py-3 rounded-xl border"
          />

          <input type="file" accept="image/*" onChange={handleFileChange} />

          {preview && (
            <img
              src={getImageSrc(preview)}
              className="w-full h-48 object-cover rounded-xl"
              alt="미리보기"
            />
          )}

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={10}
            className="w-full px-4 py-3 rounded-xl border"
            placeholder="내용"
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex justify-end gap-3">
            <button
              onClick={() => router.back()}
              className="px-5 py-2 border rounded-xl"
            >
              취소
            </button>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-5 py-2 bg-blue-500 text-white rounded-xl"
            >
              {loading ? "처리 중..." : mode === "create" ? "등록" : "수정"}
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
