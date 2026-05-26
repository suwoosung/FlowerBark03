"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import clientAxios from "@/lib/clientAxios";
import { Diary } from "@/types/diary";

interface DiaryEditorProps {
  mode: "create" | "edit";
  diaryId?: string;
}

const WEATHER_OPTIONS = [
  { value: "sunny",  emoji: "☀️",  label: "맑음" },
  { value: "cloudy", emoji: "☁️",  label: "흐림" },
  { value: "rainy",  emoji: "🌧️", label: "비" },
  { value: "snowy",  emoji: "❄️",  label: "눈" },
  { value: "windy",  emoji: "🌬️", label: "바람" },
];

const MOOD_OPTIONS = [
  { value: "happy",   emoji: "😊", label: "행복" },
  { value: "sad",     emoji: "😢", label: "슬픔" },
  { value: "angry",   emoji: "😠", label: "화남" },
  { value: "excited", emoji: "🥳", label: "신남" },
  { value: "tired",   emoji: "😴", label: "피곤" },
  { value: "anxious", emoji: "😰", label: "불안" },
];

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return "요청 처리에 실패했습니다.";
};

export default function DiaryEditor({ mode, diaryId }: DiaryEditorProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    weather: "",
    mood: "",
  });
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
      setFormData({
        title: data.title,
        content: data.content,
        weather: data.weather ?? "",
        mood: data.mood ?? "",
      });
    } catch (err) {
      console.error("일기 조회 실패", err);
      setError("수정할 일기를 불러오지 못했습니다.");
    } finally {
      setInitialLoading(false);
    }
  }, [diaryId]);

  useEffect(() => {
    if (mode === "edit") void fetchDiary();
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
      const payload = {
        title,
        content,
        weather: formData.weather || null,
        mood: formData.mood || null,
      };

      if (mode === "create") {
        const { data } = await clientAxios.post<Diary>("/diaries", payload);
        router.push(`/diary/${data.diaryId}`);
      } else {
        if (!diaryId) {
          setError("일기 번호가 올바르지 않습니다.");
          return;
        }
        await clientAxios.put<Diary>(`/diaries/${diaryId}`, payload);
        router.push(`/diary/${diaryId}`);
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
    return (
      <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
        <Header />
        <div className="py-20 text-center text-sm text-gray-500 flex-1">불러오는 중...</div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8">
        <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h1 className="text-2xl font-bold text-gray-900" data-realtime-translate>
              {mode === "create" ? "일기 작성" : "일기 수정"}
            </h1>
            <p className="mt-1 text-sm text-gray-500" data-realtime-translate>
              제목과 내용을 적으면 로그인한 계정의 개인 일기로 저장됩니다.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {/* 제목 입력 영역 */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-600" data-realtime-translate>
                일기 제목
              </label>
              <Input
                placeholder="제목을 입력하세요"
                value={formData.title}
                maxLength={100}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
              />
            </div>

            {/* 날씨 선택 영역 */}
            <div>
              <p className="mb-2 text-sm font-semibold text-gray-600" data-realtime-translate>오늘의 날씨</p>
              <div className="flex gap-2 flex-wrap">
                {WEATHER_OPTIONS.map((w) => (
                  <button
                    key={w.value}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        weather: prev.weather === w.value ? "" : w.value,
                      }))
                    }
                    className={`flex flex-col items-center rounded-xl border px-3 py-2 text-sm transition
                      ${formData.weather === w.value
                        ? "border-blue-400 bg-blue-50 font-semibold text-blue-600"
                        : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"}`}
                  >
                    <span translate="no" className="text-xl select-none">{w.emoji}</span>
                    <span className="text-xs mt-0.5 font-medium" data-realtime-translate>{w.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 기분 선택 영역 */}
            <div>
              <p className="mb-2 text-sm font-semibold text-gray-600" data-realtime-translate>오늘의 기분</p>
              <div className="flex gap-2 flex-wrap">
                {MOOD_OPTIONS.map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        mood: prev.mood === m.value ? "" : m.value,
                      }))
                    }
                    className={`flex flex-col items-center rounded-xl border px-3 py-2 text-sm transition
                      ${formData.mood === m.value
                        ? "border-green-400 bg-green-50 font-semibold text-green-600"
                        : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"}`}
                  >
                    <span translate="no" className="text-xl select-none">{m.emoji}</span>
                    <span className="text-xs mt-0.5 font-medium" data-realtime-translate>{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 본문 입력 영역 */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-600" data-realtime-translate>
                일기 내용
              </label>
              <textarea
                className="h-80 w-full resize-none rounded-lg border border-gray-300 p-4 text-sm leading-7 text-gray-700 outline-none transition focus:ring-2 focus:ring-blue-300"
                placeholder="오늘의 이야기를 기록해보세요."
                value={formData.content}
                maxLength={4000}
                onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
              />
            </div>
          </div>

          {error && <p className="mt-4 text-sm text-red-500" data-realtime-translate>{error}</p>}

          {/* 하단 제어 버튼 묶음 */}
          <div className="mt-5 flex gap-3">
            <Button
              className="flex-1 py-3 text-gray-600"
              variant="outline"
              onClick={() => router.back()}
            >
              <span data-realtime-translate>취소</span>
            </Button>
            <Button
              className="flex-1 py-3 font-bold"
              onClick={handleSubmit}
              loading={loading}
              disabled={!formData.title.trim() || !formData.content.trim()}
            >
              <span data-realtime-translate>
                {mode === "create" ? "저장" : "수정 완료"}
              </span>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}