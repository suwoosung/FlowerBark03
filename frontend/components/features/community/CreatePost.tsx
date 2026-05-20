"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { BoardType, createPost } from "@/lib/api/communityApi";
import { RootState } from "@/store/store";

export default function CreatePost() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isLoggedIn } = useSelector((state: RootState) => state.auth);
  const type: BoardType = searchParams.get("type") === "2" ? "2" : "1";

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    setPreview(selected ? URL.createObjectURL(selected) : null);
  };

  const handleSubmit = async () => {
    if (loading) return;
    if (!isLoggedIn) {
      alert("로그인이 필요합니다.");
      router.push("/login");
      return;
    }

    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 입력해 주세요.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      formData.append("type", type === "2" ? "news" : "community");
      if (file) formData.append("image", file);

      await createPost(formData, undefined, type);

      alert("등록되었습니다.");
      router.push(`/community?type=${type}`);
    } catch (err) {
      console.error("create post error:", err);
      alert(err instanceof Error ? err.message : "등록 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          {type === "2" ? "뉴스 등록" : "커뮤니티 게시글 작성"}
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          홈 &gt; {type === "2" ? "뉴스" : "게시판"} &gt; 작성
        </p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              제목
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border text-sm"
              placeholder="제목 입력"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              이미지
            </label>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {preview && (
              <div className="mt-3 relative">
                <img src={preview} className="w-full rounded-xl" alt="미리보기" />
                <button
                  onClick={() => {
                    setFile(null);
                    setPreview(null);
                  }}
                  className="absolute top-2 right-2 bg-black text-white px-2 rounded"
                >
                  X
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              내용
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={10}
              className="w-full px-4 py-3 rounded-xl border text-sm"
              placeholder="내용 입력"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              onClick={() => router.back()}
              className="px-5 py-2 rounded-xl border text-sm text-gray-600"
            >
              취소
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-blue-500 text-white px-5 py-2 rounded-xl text-sm disabled:opacity-50"
            >
              {loading ? "등록 중..." : "등록"}
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
