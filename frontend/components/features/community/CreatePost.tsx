"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
<<<<<<< HEAD
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
=======
>>>>>>> origin/hmh
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import clientAxios from "@/lib/clientAxios";

export default function CreatePost() {
  const router = useRouter();
<<<<<<< HEAD
  const { token } = useSelector((state: RootState) => state.auth);
=======
>>>>>>> origin/hmh

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim() || !content.trim()) return alert("제목과 내용을 입력해 주세요.");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (file) formData.append("image", file);

      await clientAxios.post("/community", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
<<<<<<< HEAD
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
=======
>>>>>>> origin/hmh
        },
      });
      router.push("/community?tab=community");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">게시글 작성</h1>
        <p className="text-sm text-gray-400 mt-1">홈 &gt; 게시판 &gt; 작성</p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5">

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">제목</label>
            <input
              type="text"
              placeholder="제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">첨부 파일</label>
            <div className="flex items-center gap-3">
              <label className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-500 cursor-pointer hover:bg-gray-50 transition">
                파일 선택
                <input type="file" accept="image/*" className="hidden" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              </label>
              <span className="text-sm text-gray-400">{file ? file.name : "선택된 파일 없음"}</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">본문</label>
            <textarea
              placeholder="내용을 입력하세요"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={10}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-none transition"
            />
          </div>

          <div className="flex gap-3 justify-end pt-2">
            <button
              onClick={() => router.back()}
              className="px-6 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
            >
              취소
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-50 transition"
            >
              {loading ? "등록 중..." : "등록"}
            </button>
          </div>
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
