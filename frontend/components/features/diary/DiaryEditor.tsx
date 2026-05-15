"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
<<<<<<< HEAD
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
=======
>>>>>>> origin/hmh
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";
import clientAxios from "@/lib/clientAxios";

interface DiaryEditorProps {
  mode: "create" | "edit";
  diaryId?: string;
  initialData?: { title: string; content: string };
}

export default function DiaryEditor({ mode, diaryId, initialData }: DiaryEditorProps) {
  const router = useRouter();
<<<<<<< HEAD
  const { token } = useSelector((state: RootState) => state.auth);
=======
>>>>>>> origin/hmh
  const [formData, setFormData] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (mode === "edit" && initialData) {
      setFormData({ title: initialData.title, content: initialData.content });
    } else if (mode === "edit" && diaryId) {
      fetchDiary();
    }
  }, [mode, initialData, diaryId]);

  const fetchDiary = async () => {
    try {
<<<<<<< HEAD
      const { data } = await clientAxios.get(`/v1/diaries/${diaryId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
=======
      const { data } = await clientAxios.get(`/diaries/${diaryId}`);
>>>>>>> origin/hmh
      setFormData({ title: data.title, content: data.content });
    } catch (err) {
      console.error("일기 로딩 실패", err);
    }
  };

  const handleSubmit = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      setError("제목과 내용을 입력해주세요.");
      return;
    }
    setLoading(true);
    setError("");
    try {
<<<<<<< HEAD
      const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

      if (mode === "create") {
        await clientAxios.post("/v1/diaries", formData, { headers: authHeader });
      } else {
        await clientAxios.put(`/v1/diaries/${diaryId}`, formData, { headers: authHeader });
=======
      if (mode === "create") {
        await clientAxios.post("/diaries", formData);
      } else {
        await clientAxios.put(`/diaries/${diaryId}`, formData);
>>>>>>> origin/hmh
      }
      router.push("/diary");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "저장 실패");
      console.error("저장 실패:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div className="mb-2">
        <h2 className="text-xl font-bold text-gray-800">
          {mode === "create" ? "새 일기 작성" : "일기 수정하기"}
        </h2>
        {mode === "edit" && (
          <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
            <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
            기존 기록을 수정하고 있습니다.
          </p>
        )}
      </div>

      <Input
        placeholder="제목을 입력하세요"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
      />

      <textarea
        className="w-full h-80 p-4 border border-gray-200 rounded-xl resize-none outline-none focus:ring-2 focus:ring-blue-100 transition-all text-gray-700 leading-relaxed"
        placeholder="오늘의 이야기를 기록해보세요..."
        value={formData.content}
        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex gap-3 mt-2">
        <Button
          className="flex-1 py-3 text-gray-500 font-medium"
          variant="outline"
          onClick={() => router.back()}
        >
          취소
        </Button>
        <Button
          className="flex-1 py-3 font-bold"
          onClick={handleSubmit}
          loading={loading}
          disabled={!formData.title.trim() || !formData.content.trim()}
        >
          {mode === "create" ? "일기 저장" : "수정 완료"}
        </Button>
      </div>
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
