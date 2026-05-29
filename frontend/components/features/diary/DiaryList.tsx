"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { PenLine } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import clientAxios from "@/lib/clientAxios";
import { RootState } from "@/store/store";
import { Diary } from "@/types/diary";
import { applyFixedTranslations, LANGUAGE_CHANGE_EVENT } from "@/lib/uiTranslations";
import { translateRealtimeNodes } from "@/lib/realtimeTranslate";

const WEATHER_EMOJI: Record<string, string> = {
  sunny: "☀️", cloudy: "☁️", rainy: "🌧️", snowy: "❄️", windy: "🌬️",
};

const WEATHER_LABEL: Record<string, string> = {
  sunny: "맑음", cloudy: "흐림", rainy: "비", snowy: "눈", windy: "바람",
};

const MOOD_EMOJI: Record<string, string> = {
  happy: "😊", sad: "😢", angry: "😠", excited: "🥳", tired: "😴", anxious: "😰",
};

const MOOD_LABEL: Record<string, string> = {
  happy: "행복", sad: "슬픔", angry: "화남", excited: "신남", tired: "피곤", anxious: "불안",
};

export default function DiaryList() {
  const router = useRouter();
  const { isLoggedIn } = useSelector((state: RootState) => state.auth);

  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDiaries = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await clientAxios.get<Diary[]>("/diaries");
      setDiaries(data);
    } catch (err) {
      console.error("일기 목록 조회 실패", err);
      setError("일기 목록을 불러오지 못했습니다.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      void fetchDiaries();
    } else {
      setDiaries([]);
      setLoading(false);
    }
  }, [fetchDiaries, isLoggedIn]);

  // ✅ 언어 초기 적용 + 이벤트 리스너
  useEffect(() => {
    const savedLang = localStorage.getItem("preferred_lang") === "JP" ? "JP" : "KR";

    applyFixedTranslations(savedLang);
    if (savedLang === "JP") translateRealtimeNodes(savedLang);

    const handleLangChange = (e: Event) => {
      const lang = (e as CustomEvent).detail?.lang;
      if (lang) {
        applyFixedTranslations(lang);
        translateRealtimeNodes(lang);
      }
    };

    window.addEventListener(LANGUAGE_CHANGE_EVENT, handleLangChange);
    return () => window.removeEventListener(LANGUAGE_CHANGE_EVENT, handleLangChange);
  }, []);

  // ✅ 일기 목록 로드 후 번역 재적용
  useEffect(() => {
    if (diaries.length === 0) return;
    const savedLang = localStorage.getItem("preferred_lang") === "JP" ? "JP" : "KR";
    setTimeout(() => {
      applyFixedTranslations(savedLang);
      translateRealtimeNodes(savedLang);
    }, 100);
  }, [diaries]);

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900" data-i18n="myDiary">
              내 일기
            </h1>
            <p className="mt-1 text-sm text-gray-500" data-i18n="diaryDescription">
              로그인한 계정으로 작성한 일기만 표시됩니다.
            </p>
          </div>

          {isLoggedIn && (
            <button
              type="button"
              onClick={() => router.push("/diary/write")}
              className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              <PenLine size={16} />
              <span data-i18n="writeDiary">일기 쓰기</span>
            </button>
          )}
        </div>

        {!isLoggedIn ? (
          <div className="rounded-lg border border-dashed border-gray-200 bg-white p-10 text-center">
            <p className="font-semibold text-gray-800" data-i18n="loginRequired">
              로그인이 필요합니다.
            </p>
            <p className="mt-2 text-sm text-gray-500" data-i18n="diaryLoginDescription">
              일기는 개인 기록이므로 로그인 후 확인할 수 있습니다.
            </p>
            <button
              type="button"
              onClick={() => router.push("/login")}
              className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <span data-i18n="loginAction">로그인하기</span>
            </button>
          </div>
        ) : loading ? (
          <div className="py-20 text-center text-sm text-gray-500" data-i18n="loading">
            불러오는 중...
          </div>
        ) : error ? (
          <div className="rounded-lg border border-red-100 bg-white p-8 text-center text-sm text-red-500">
            <span data-i18n="diaryLoadError">{error}</span>
          </div>
        ) : diaries.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-200 bg-white p-10 text-center">
            <p className="font-semibold text-gray-800" data-i18n="noDiaries">
              아직 작성한 일기가 없습니다.
            </p>
            <p className="mt-2 text-sm text-gray-500" data-i18n="firstDiaryHint">
              첫 기록을 남겨보세요.
            </p>
            <button
              type="button"
              onClick={() => router.push("/diary/write")}
              className="mt-5 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              <span data-i18n="firstDiary">첫 일기 쓰기</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {diaries.map((diary) => (
              <button
                key={diary.diaryId}
                type="button"
                onClick={() => router.push(`/diary/${diary.diaryId}`)}
                className="flex min-h-44 flex-col rounded-lg border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:border-green-200 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    {diary.createdAt.slice(0, 10)}
                  </span>
                </div>

                {(diary.weather || diary.mood) && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {diary.weather && (
                      <span className="flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs text-blue-600">
                        <span translate="no" className="select-none">
                          {WEATHER_EMOJI[diary.weather] ?? "🌤️"}
                        </span>
                        <span data-realtime-translate>
                          {WEATHER_LABEL[diary.weather] ?? diary.weather}
                        </span>
                      </span>
                    )}

                    {diary.mood && (
                      <span className="flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs text-green-600">
                        <span translate="no" className="select-none">
                          {MOOD_EMOJI[diary.mood] ?? "😐"}
                        </span>
                        <span data-realtime-translate>
                          {MOOD_LABEL[diary.mood] ?? diary.mood}
                        </span>
                      </span>
                    )}
                  </div>
                )}

                <strong
                  className="mt-3 line-clamp-2 text-base font-bold text-gray-900"
                  data-realtime-translate
                >
                  {diary.title}
                </strong>

                <span
                  className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600"
                  data-realtime-translate
                >
                  {diary.content}
                </span>

                <span className="mt-auto pt-4 text-xs font-semibold text-green-600">
                  <span data-i18n="view">자세히 보기</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}