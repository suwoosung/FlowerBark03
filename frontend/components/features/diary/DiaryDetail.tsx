// @/components/DiaryDetail.tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import clientAxios from "@/lib/clientAxios";
import { Diary } from "@/types/diary";

interface DiaryDetailProps {
  diaryId: string;
  locale: "ko" | "ja"; 
}

const WEATHER_EMOJI: Record<string, string> = {
  sunny: "☀️", cloudy: "☁️", rainy: "🌧️", snowy: "❄️", windy: "🌬️",
};

const MOOD_EMOJI: Record<string, string> = {
  happy: "😊", sad: "😢", angry: "😠", excited: "🥳", tired: "😴", anxious: "😰",
};

const WEATHER_LABEL: Record<"ko" | "ja", Record<string, string>> = {
  ko: { sunny: "맑음", cloudy: "흐림", rainy: "비", snowy: "눈", windy: "바람" },
  ja: { sunny: "晴れ", cloudy: "曇り", rainy: "雨", snowy: "雪", windy: "風" },
};

const MOOD_LABEL: Record<"ko" | "ja", Record<string, string>> = {
  ko: { happy: "행복", sad: "슬픔", angry: "화남", excited: "신남", tired: "피곤", anxious: "불안" },
  ja: { happy: "幸せ", sad: "悲しみ", angry: "怒り", excited: "ワクワク", tired: "疲労", anxious: "不安" },
};

export default function DiaryDetail({ diaryId, locale }: DiaryDetailProps) {
  const router = useRouter();
  const [diary, setDiary] = useState<Diary | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [error, setError] = useState("");

  // 일기 상세 데이터 가져오기
  const fetchDiary = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await clientAxios.get<Diary>(`/diaries/${diaryId}`);
      setDiary(data);
    } catch (err) {
      console.error("일기 상세 조회 실패", err);
      setError(locale === "ja" ? "日記의 読み込みに失敗しました。" : "일기를 불러오지 못했습니다.");
    } finally {
      setLoading(false);
    }
  }, [diaryId, locale]);

  useEffect(() => {
    void fetchDiary();
  }, [fetchDiary]);

  // 일기 삭제 로직
  const handleDelete = async () => {
    const confirmMessage = locale === "ja" 
      ? " 정말로 이 日記를 削除하시겠습니까?" 
      : "정말로 이 일기를 삭제하시겠습니까?";
    
    if (!window.confirm(confirmMessage)) return;

    setDeleteLoading(true);
    try {
      await clientAxios.delete(`/diaries/${diaryId}`);
      router.push("/diary"); // 삭제 후 목록으로 이동
      router.refresh();
    } catch (err) {
      console.error("일기 삭제 실패", err);
      alert(locale === "ja" ? "削除에 失敗했습니다." : "삭제에 실패했습니다.");
    } finally {
      setDeleteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
        <Header />
        <div className="py-20 text-center text-sm text-gray-500 flex-1">Loading...</div>
        <Footer />
      </div>
    );
  }

  if (error || !diary) {
    return (
      <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
        <Header />
        <div className="text-center py-20 text-red-500 flex-1">{error || "Not Found"}</div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8">
        
        {/* 상단 네비게이션 및 컨트롤 버튼 영역 */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          {/* 목록으로 이동 버튼 */}
          <button
            type="button"
            onClick={() => router.push("/diary")}
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-gray-900"
          >
            <ArrowLeft size={18} />
            <span data-realtime-translate>목록으로</span>
          </button>

          {/* 수정 및 삭제 버튼 묶음 */}
          <div className="flex items-center gap-2">
            {/* 수정 버튼 */}
            <button
              type="button"
              onClick={() => router.push(`/diary/edit/${diaryId}`)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
            >
              <Pencil size={15} />
              <span data-realtime-translate>수정</span>
            </button>

            {/* 삭제 버튼 */}
            <button
              type="button"
              disabled={deleteLoading}
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 disabled:opacity-50"
            >
              <Trash2 size={15} />
              <span data-realtime-translate>삭제</span>
            </button>
          </div>
        </div>

        {/* 일기 본문 카드 구조 */}
        <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">{diary.createdAt.slice(0, 10)}</p>
            <div className="flex items-center gap-2">
              
              {/* ✅ 날씨 이모티콘 칩 */}
              {diary.weather && (
                <span className="flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-sm text-blue-600">
                  <span translate="no" className="select-none">
                    {WEATHER_EMOJI[diary.weather] ?? "🌤️"}
                  </span>
                  <span className="text-xs font-medium" data-realtime-translate>
                    {WEATHER_LABEL[locale]?.[diary.weather] ?? diary.weather}
                  </span>
                </span>
              )}

              {/* ✅ 기분 이모티콘 칩 */}
              {diary.mood && (
                <span className="flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-sm text-green-600">
                  <span translate="no" className="select-none">
                    {MOOD_EMOJI[diary.mood] ?? "😐"}
                  </span>
                  <span className="text-xs font-medium" data-realtime-translate>
                    {MOOD_LABEL[locale]?.[diary.mood] ?? diary.mood}
                  </span>
                </span>
              )}

            </div>
          </div>

          <h1 className="mt-3 text-2xl font-bold leading-tight text-gray-900" data-realtime-translate>
            {diary.title}
          </h1>
          <div className="mt-6 whitespace-pre-wrap break-words text-base leading-8 text-gray-700" data-realtime-translate>
            {diary.content}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}