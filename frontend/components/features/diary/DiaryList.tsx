"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import clientAxios from "@/lib/clientAxios";

interface DiaryItem {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  emotion?: string;
}

const EMOTIONS: Record<string, string> = {
  happy: "😊",
  sad: "😢",
  angry: "😠",
  excited: "🎉",
  calm: "😌",
};

export default function DiaryList() {
  const router = useRouter();
<<<<<<< HEAD
  const { isLoggedIn, token } = useSelector((state: RootState) => state.auth);
=======
  const { isLoggedIn } = useSelector((state: RootState) => state.auth);
>>>>>>> origin/hmh

  const [diaries, setDiaries] = useState<DiaryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDiaries();
  }, []);

  const fetchDiaries = async () => {
    try {
<<<<<<< HEAD
      const { data } = await clientAxios.get("/diary", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
=======
      const { data } = await clientAxios.get("/diaries");
>>>>>>> origin/hmh
      setDiaries(data.content ?? data ?? []);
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
        <h1 className="text-2xl font-bold text-gray-800">일기</h1>
        <p className="text-sm text-gray-400 mt-1">홈 &gt; 일기</p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1">

        <div className="flex justify-between items-center mb-6">
          <p className="text-sm text-gray-500">
            총 <span className="font-semibold text-gray-800">{diaries.length}</span>개의 일기
          </p>
          {isLoggedIn && (
            <button
              onClick={() => router.push("/diary/write")}
              className="px-5 py-2.5 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600 transition"
            >
              ✏️ 일기 쓰기
            </button>
          )}
        </div>

        {loading ? (
          <div className="py-20 text-center text-gray-400 text-sm">불러오는 중...</div>
        ) : diaries.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-4xl mb-3">📔</p>
            <p className="text-gray-400 text-sm">아직 작성한 일기가 없습니다.</p>
            {isLoggedIn && (
              <button
                onClick={() => router.push("/diary/write")}
                className="mt-4 px-5 py-2.5 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600 transition"
              >
                첫 일기 쓰기
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {diaries.map((diary) => (
              <div
                key={diary.id}
                onClick={() => router.push(`/diary/${diary.id}`)}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer p-5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{diary.createdAt?.slice(0, 10)}</span>
                  {diary.emotion && (
                    <span className="text-lg">{EMOTIONS[diary.emotion] ?? "📝"}</span>
                  )}
                </div>
                <p className="font-bold text-gray-800 text-base leading-snug">{diary.title}</p>
                <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{diary.content}</p>
                <div className="mt-auto pt-2 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-xs text-green-500 font-medium">일기 보기 →</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
