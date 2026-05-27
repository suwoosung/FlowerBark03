"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { BoardType, createPost } from "@/lib/api/communityApi";
import { RootState } from "@/store/store";

export default function CreatePost() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);

  const type: BoardType = searchParams.get("type") === "2" ? "2" : "1";

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isAdmin = user?.roleId === 2;

  useEffect(() => {
    if (!isLoggedIn) {
      alert("로그인이 필요한 서비스입니다. 로그인 페이지로 이동합니다.");
      router.push("/login");
      return;
    }

    if (type === "2" && !isAdmin) {
      alert("뉴스 게시글은 관리자만 작성할 수 있습니다.");
      router.push("/community?type=2");
    }
  }, [isLoggedIn, isAdmin, type, router]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    setPreview(selected ? URL.createObjectURL(selected) : null);
  };

  const handleSubmit = async () => {
    if (loading) return;

    if (!isLoggedIn) {
      alert("로그인 세션이 없거나 만료되었습니다.");
      router.push("/login");
      return;
    }

    if (type === "2" && !isAdmin) {
      alert("뉴스 게시판은 관리자만 작성할 수 있습니다.");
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

      await createPost(formData, type);

      alert("등록되었습니다.");
      router.push(`/community?type=${type}`);
    } catch (err) {
      console.error("create post error:", err);
      alert(err instanceof Error ? err.message : "등록 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn || (type === "2" && !isAdmin)) return null;

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800" data-realtime-translate>
          {type === "2" ? "뉴스 등록" : "커뮤니티 게시글 작성"}
        </h1>
        <p className="text-sm text-gray-400 mt-1" data-realtime-translate>
          홈 &gt; {type === "2" ? "뉴스" : "게시판"} &gt; 작성
        </p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5">

          {/* 제목 */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2" data-realtime-translate>
              제목
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border text-sm"
              placeholder="제목 입력"
              data-no-translate
            />
          </div>

          {/* 이미지 */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2" data-realtime-translate>
              이미지
            </label>
            <input
              id="fileInput"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <label
              htmlFor="fileInput"
              className="cursor-pointer inline-block px-4 py-2 rounded-xl border text-sm text-gray-600 hover:bg-gray-50 transition"
              data-realtime-translate
            >
              {file ? file.name : "파일 선택"}
            </label>

            {preview && (
              <div className="mt-3 relative">
                <img
                  src={preview}
                  className="w-full max-h-80 object-cover rounded-xl"
                  alt="미리보기"
                />
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setPreview(null);
                  }}
                  className="absolute top-2 right-2 bg-black/70 hover:bg-black text-white w-7 h-7 flex items-center justify-center rounded-full text-xs transition"
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          {/* 내용 */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2" data-realtime-translate>
              내용
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={10}
              className="w-full px-4 py-3 rounded-xl border text-sm"
              placeholder="내용 입력"
              data-no-translate
            />
          </div>

          {/* 버튼 */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-5 py-2 rounded-xl border text-sm text-gray-600 hover:bg-gray-50 transition"
              data-realtime-translate
            >
              취소
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl text-sm disabled:opacity-50 transition"
              data-realtime-translate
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