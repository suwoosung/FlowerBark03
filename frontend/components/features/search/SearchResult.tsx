"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
<<<<<<< HEAD
=======
import clientAxios from "@/lib/clientAxios";
>>>>>>> origin/hmh
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

interface SearchPost {
  postId: number;
  title: string;
  content: string;
  username: string;
  createdAt: string;
}

export default function SearchResult() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const keyword = searchParams.get("q") ?? "";

  const [results, setResults] = useState<SearchPost[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!keyword.trim()) return;
    fetchResults();
  }, [keyword]);

  const fetchResults = async () => {
    setLoading(true);
    try {
<<<<<<< HEAD
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/search?keyword=${keyword}`
      );
      const data = await res.json();
=======
      const { data } = await clientAxios.get("/search", {
        params: { keyword },
      });
>>>>>>> origin/hmh
      setResults(data.content ?? []);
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
        <h1 className="text-2xl font-bold text-gray-800">검색 결과</h1>
        <p className="text-sm text-gray-400 mt-1">
          <span className="text-blue-500 font-semibold">"{keyword}"</span> 검색 결과
        </p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1">
        {loading ? (
          <div className="py-20 text-center text-gray-400 text-sm">검색 중...</div>
        ) : results.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-gray-400 text-sm">검색 결과가 없습니다.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-gray-400 mb-2">
              총 <span className="font-semibold text-gray-700">{results.length}</span>건
            </p>
            {results.map((post) => (
              <div
                key={post.postId}
                onClick={() => router.push(`/community/${post.postId}`)}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer p-5"
              >
                <p className="font-bold text-gray-800 mb-1">{post.title}</p>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">{post.content}</p>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span>{post.username}</span>
                  <span>·</span>
                  <span>{post.createdAt?.slice(0, 10)}</span>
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
