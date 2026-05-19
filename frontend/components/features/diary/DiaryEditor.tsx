"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";
import clientAxios from "@/lib/clientAxios";
import { Diary } from "@/types/diary";

interface DiaryEditorProps {
  mode: "create" | "edit";
  diaryId?: string;
}

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) {
    return error.message;
  }

  return "요청 처리에 실패했습니다.";
};

export default function DiaryEditor({ mode, diaryId }: DiaryEditorProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(mode === "edit");
  const [error, setError] = useState("");

  const fetchDiary = useCallback(async () => {
    if (!diaryId) {
      setError("일기 번호가 올바르지 않습니다.");
      setInitialLoading(false);
      return;
    }

    setInitialLoading(true);
    setError("");

    try {
      const { data } = await clientAxios.get<Diary>(`/diaries/${diaryId}`);
      setFormData({ title: data.title, content: data.content });
    } catch (err) {
      console.error("일기 조회 실패", err);
      setError("수정할 일기를 불러오지 못했습니다.");
    } finally {
      setInitialLoading(false);
    }
  }, [diaryId]);

  useEffect(() => {
    if (mode === "edit") {
      void fetchDiary();
    }
  }, [fetchDiary, mode]);

  const handleSubmit = async () => {
    const title = formData.title.trim();
    const content = formData.content.trim();

    if (!title || !content) {
      setError("제목과 내용을 모두 입력해주세요.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      if (mode === "create") {
        const { data } = await clientAxios.post<Diary>("/diaries", { title, content });
        router.push(`/diary/${data.diaryId}`);
      } else {
        if (!diaryId) {
          setError("일기 번호가 올바르지 않습니다.");
          return;
        }

        const { data } = await clientAxios.put<Diary>(`/diaries/${diaryId}`, {
          title,
          content,
        });
        router.push(`/diary/${data.diaryId}`);
      }

      router.refresh();
    } catch (err) {
      setError(getErrorMessage(err));
      console.error("일기 저장 실패", err);
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return <div className="py-20 text-center text-sm text-gray-500">불러오는 중...</div>;
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col px-4 py-8">
      <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-gray-900">
            {mode === "create" ? "일기 작성" : "일기 수정"}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            제목과 내용을 적으면 로그인한 계정의 개인 일기로 저장됩니다.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Input
            placeholder="제목을 입력하세요"
            value={formData.title}
            maxLength={100}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, title: event.target.value }))
            }
          />

          <textarea
            className="h-80 w-full resize-none rounded-lg border border-gray-300 p-4 text-sm leading-7 text-gray-700 outline-none transition focus:ring-2 focus:ring-blue-300"
            placeholder="오늘의 이야기를 기록해보세요."
            value={formData.content}
            maxLength={4000}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, content: event.target.value }))
            }
          />
        </div>

        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

        <div className="mt-5 flex gap-3">
          <Button
            className="flex-1 py-3 text-gray-600"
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
            {mode === "create" ? "저장" : "수정 완료"}
          </Button>
        </div>
      </div>
    </div>
  );
}
