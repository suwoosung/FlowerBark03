"use client";

import { useAuth } from "@/hook/useAuth";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const { isLoggedIn, user, logout } = useAuth();

  const [keyword, setKeyword] = useState("");
  const [language, setLanguage] = useState("KR");

  return (
    <header className="sticky top-0 z-50 flex h-[70px] w-full items-center justify-between border-b bg-[#f5f5f5]">

      {/* LEFT LOGO */}
      <div className="flex items-center pl-6 text-2xl font-bold text-black">

        <Link href="/" className="flex items-center gap-2">
          <span className="text-pink-400">🌸</span>
          꽃멍이
        </Link>

      </div>

      {/* CENTER NAV */}
      <nav className="flex gap-10 text-[16px] font-bold text-gray-700">

        <Link href="/intro" className="transition hover:text-black">
          센터 소개
        </Link>

        <Link href="/business" className="transition hover:text-black">
          사업 소개
        </Link>

        <Link href="/community" className="transition hover:text-black">
          게시판
        </Link>

        <Link href="/guide" className="transition hover:text-black">
          이용 안내
        </Link>

      </nav>

      {/* RIGHT AREA */}
      <div className="flex items-center gap-5 pr-6">

        {/* SEARCH */}
        <div className="flex items-center rounded-full border border-gray-300 bg-white px-3 py-1 shadow-sm">

          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="검색어 입력"
            className="w-[180px] bg-transparent text-sm outline-none"
          />

          <button className="text-red-500 transition hover:scale-110">
            🔍
          </button>

        </div>

        {/* LANGUAGE SWITCH */}
        <div className="flex overflow-hidden rounded-full border border-gray-300 bg-white text-sm font-bold shadow-sm">

          <button
            onClick={() => setLanguage("KR")}
            className={`px-4 py-1 transition ${
              language === "KR"
                ? "bg-black text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            한국어
          </button>

          <button
            onClick={() => setLanguage("JP")}
            className={`border-l border-gray-300 px-4 py-1 transition ${
              language === "JP"
                ? "bg-black text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            日本語
          </button>

        </div>

        {/* AUTH */}
        <div className="flex items-center gap-3">

          {isLoggedIn ? (
            <>
              <span className="text-sm text-black">
                <strong>{user?.name || "사용자"}</strong>님
              </span>

              <button
                onClick={logout}
                className="border border-gray-300 bg-white px-3 py-1 text-xs text-black transition hover:bg-gray-100"
              >
                로그아웃
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="font-bold text-blue-600 hover:underline"
            >
              로그인
            </Link>
          )}

        </div>

      </div>

    </header>
  );
}