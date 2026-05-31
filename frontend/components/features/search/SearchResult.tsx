"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import clientAxios from "@/lib/clientAxios";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

interface SearchPost {
  type: "community" | "diary";  // ✅ 소문자로 수정
  id: number;
  title: string;
  content: string;
  userName: string;
  createDate: string;
  thumbPath: string | null;
}

const isJapanese = (text: string) => /[\u3040-\u30FF]/.test(text);

export default function SearchResult() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const keyword = searchParams.get("q") ?? "";

  const [results, setResults] = useState<SearchPost[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchResults = useCallback(async () => {
    if (!keyword.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const { data } = await clientAxios.get<SearchPost[]>("/search", {
        params: {
          keyword,
          lang: isJapanese(keyword) ? "jp" : "ko",
        },
      });
      setResults(data ?? []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [keyword]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  const handleClick = (post: SearchPost) => {
    if (post.type === "community") {       // ✅ 소문자로 수정
      router.push(`/community/${post.id}`);
    } else {
      router.push(`/diary/${post.id}`);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">검색 결과</h1>
        <p className="text-sm text-gray-400 mt-1">
          <span className="text-blue-500 font-semibold">"{keyword}"</span> 검색 결과
        </p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1">
        {loading ? (
          <div className="py-20 text-center text-gray-400 text-sm">
            {isJapanese(keyword) ? "検索中..." : "검색 중..."}
          </div>
        ) : results.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-gray-400 text-sm">
              {isJapanese(keyword) ? "検索結果がありません。" : "검색 결과가 없습니다."}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-gray-400 mb-2">
              총 <span className="font-semibold text-gray-700">{results.length}</span>건
            </p>
            {results.map((post) => (
              <div
                key={`${post.type}-${post.id}`}
                onClick={() => handleClick(post)}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer p-5"
              >
                <span className={`mb-2 inline-block rounded-full px-2 py-0.5 text-xs font-semibold
                  ${post.type === "community"    // ✅ 소문자로 수정
                    ? "bg-blue-100 text-blue-600"
                    : "bg-green-100 text-green-600"}`}>
                  {post.type === "community"     // ✅ 소문자로 수정
                    ? (isJapanese(keyword) ? "コミュニティ" : "커뮤니티")
                    : (isJapanese(keyword) ? "日記" : "일기")}
                </span>

                <p className="font-bold text-gray-800 mb-1">{post.title}</p>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">{post.content}</p>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span>{post.userName}</span>
                  <span>·</span>
                  <span>{post.createDate?.slice(0, 10)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}