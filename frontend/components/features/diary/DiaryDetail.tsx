"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import clientAxios from "@/lib/clientAxios";
import { Diary } from "@/types/diary";

interface DiaryDetailProps {
  diaryId: string;
}

export default function DiaryDetail({ diaryId }: DiaryDetailProps) {
  const router = useRouter();
  const [diary, setDiary] = useState<Diary | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const fetchDiary = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await clientAxios.get<Diary>(`/diaries/${diaryId}`);
      setDiary(data);
    } catch (err) {
      console.error("일기 상세 조회 실패", err);
      setError("일기를 불러오지 못했습니다.");
    } finally {
      setLoading(false);
    }
  }, [diaryId]);

  useEffect(() => {
    void fetchDiary();
  }, [fetchDiary]);

  const handleDelete = async () => {
    if (!window.confirm("이 일기를 삭제할까요?")) {
      return;
    }

    setDeleting(true);

    try {
      await clientAxios.delete(`/diaries/${diaryId}`);
      router.push("/diary");
      router.refresh();
    } catch (err) {
      console.error("일기 삭제 실패", err);
      setError("일기 삭제에 실패했습니다.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <div className="py-20 text-center text-sm text-gray-500" data-i18n="loading">불러오는 중...</div>;
  }

  if (error || !diary) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="rounded-lg border border-red-100 bg-white p-8 text-center">
          <p className="text-sm text-red-500">{error || "일기를 찾을 수 없습니다."}</p>
          <button
            type="button"
            onClick={() => router.push("/diary")}
            className="mt-5 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            <span data-i18n="listBack">목록으로</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col px-4 py-8">
      <div className="mb-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => router.push("/diary")}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <ArrowLeft size={16} />
          <span data-i18n="list">목록</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => router.push(`/diary/edit/${diary.diaryId}`)}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            <Pencil size={16} />
            <span data-i18n="edit">수정</span>
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
          >
            <Trash2 size={16} />
            <span data-i18n={deleting ? "deleteInProgress" : "delete"}>
              {deleting ? "삭제 중" : "삭제"}
            </span>
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
        <p className="text-sm text-gray-400">{diary.createdAt}</p>
        <h1 className="mt-3 text-2xl font-bold leading-tight text-gray-900" data-realtime-translate>{diary.title}</h1>
        <div className="mt-6 whitespace-pre-wrap break-words text-base leading-8 text-gray-700" data-realtime-translate>
          {diary.content}
        </div>
        {diary.updatedAt && diary.updatedAt !== diary.createdAt && (
          <p className="mt-8 border-t border-gray-100 pt-4 text-xs text-gray-400">
            <span data-i18n="updatedAt">마지막 수정:</span> {diary.updatedAt}
          </p>
        )}
      </div>
    </article>
  );
}
