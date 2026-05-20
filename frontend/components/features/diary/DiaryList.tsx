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

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900" data-i18n="myDiary">내 일기</h1>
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
            <p className="font-semibold text-gray-800" data-i18n="loginRequired">로그인이 필요합니다.</p>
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
          <div className="py-20 text-center text-sm text-gray-500" data-i18n="loading">불러오는 중...</div>
        ) : error ? (
          <div className="rounded-lg border border-red-100 bg-white p-8 text-center text-sm text-red-500">
            <span data-i18n="diaryLoadError">{error}</span>
          </div>
        ) : diaries.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-200 bg-white p-10 text-center">
            <p className="font-semibold text-gray-800" data-i18n="noDiaries">아직 작성한 일기가 없습니다.</p>
            <p className="mt-2 text-sm text-gray-500" data-i18n="firstDiaryHint">첫 기록을 남겨보세요.</p>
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
                <span className="text-xs text-gray-400">
                  {diary.createdAt.slice(0, 10)}
                </span>
                <strong className="mt-3 line-clamp-2 text-base font-bold text-gray-900" data-realtime-translate>
                  {diary.title}
                </strong>
                <span className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600" data-realtime-translate>
                  {diary.content}
                </span>
                <span className="mt-auto pt-4 text-xs font-semibold text-green-600">
                  <span data-i18n="viewDetail">자세히 보기</span>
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
