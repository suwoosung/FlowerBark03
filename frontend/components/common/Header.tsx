"use client";

import { useAuth } from "@/hook/useAuth";
<<<<<<< HEAD
=======
import clientAxios from "@/lib/clientAxios";
>>>>>>> origin/hmh
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const { isLoggedIn, user, logout } = useAuth();
  const router = useRouter();
  const [keyword, setKeyword] = useState("");

  const translatePage = async (targetLang: "KR" | "JP") => {
    const elements = document.querySelectorAll("[data-translate]");
    const texts = Array.from(elements).map((el) => el.textContent || "");
    try {
<<<<<<< HEAD
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/translate-bulk`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ texts, targetLang }),
        }
      );
      const data = await res.json();
=======
      const { data } = await clientAxios.post("/translate-bulk", {
        texts,
        targetLang,
      });
>>>>>>> origin/hmh
      elements.forEach((el, i) => {
        el.textContent = data.translatedTexts[i];
      });
    } catch (err) {
      console.error("번역 실패:", err);
    }
  };

  // ✅ 검색 기능 활성화
  const handleSearch = () => {
    if (keyword.trim()) router.push(`/search?q=${keyword}`);
  };

  return (
    <header className="sticky top-0 z-50 flex h-[70px] w-full items-center justify-between border-b bg-[#f5f5f5]">

      {/* LEFT LOGO */}
      <div className="flex items-center pl-6 text-2xl font-bold text-black">
        <Link href="/" className="flex items-center gap-2" data-translate>
          <span className="text-pink-400">🌸</span>
          꽃멍이
        </Link>
      </div>

      {/* CENTER NAV — ✅ 클릭 시 이동 */}
      <nav className="flex gap-10 text-[16px] font-bold text-gray-700">
        <Link href="/intro" className="transition hover:text-black" data-translate>
          센터 소개
        </Link>
        <Link href="/business" className="transition hover:text-black" data-translate>
          사업 소개
        </Link>
        <Link href="/community" className="transition hover:text-black" data-translate>
          게시판
        </Link>
        <Link href="/guide" className="transition hover:text-black" data-translate>
          이용 안내
        </Link>
      </nav>

      {/* RIGHT AREA */}
      <div className="flex items-center gap-5 pr-6">

        {/* ✅ 검색창 — 엔터 + 버튼 클릭 모두 동작 */}
        <div className="flex items-center rounded-full border border-gray-300 bg-white px-3 py-1 shadow-sm">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="검색어 입력"
            className="w-[180px] bg-transparent text-sm outline-none"
          />
          <button
            onClick={handleSearch}
            className="text-red-500 transition hover:scale-110"
          >
            🔍
          </button>
        </div>

        {/* LANGUAGE SWITCH */}
        <div className="flex overflow-hidden rounded-full border border-gray-300 bg-white text-sm font-bold shadow-sm">
          <button
            onClick={() => translatePage("KR")}
            className="px-4 py-1 bg-white text-gray-700 hover:bg-gray-100"
          >
            한국어
          </button>
          <button
            onClick={() => translatePage("JP")}
            className="border-l border-gray-300 px-4 py-1 bg-white text-gray-700 hover:bg-gray-100"
          >
            日本語
          </button>
        </div>

        {/* AUTH */}
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <button
                onClick={() => router.push("/mypage")}
                className="text-sm text-black font-semibold hover:text-blue-600 transition"
              >
                <strong>{user?.nickname ?? user?.email ?? "사용자"}</strong>님
              </button>
              <button
                onClick={logout}
                className="border border-gray-300 bg-white px-3 py-1 text-xs text-black transition hover:bg-gray-100"
              >
                로그아웃
              </button>
            </>
          ) : (
            <Link href="/login" className="font-bold text-blue-600 hover:underline">
              로그인
            </Link>
          )}
        </div>

      </div>
    </header>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
