"use client";

import { useAuth } from "@/hook/useAuth";
import {
  getSavedLanguage,
  LANGUAGE_CHANGE_EVENT,
  setSavedLanguage,
  t,
} from "@/lib/uiTranslations";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const { isLoggedIn, user, logout } = useAuth();
  const router = useRouter();
  const isAdmin = user?.roles?.includes("ROLE_ADMIN") ?? false;
  const [keyword, setKeyword] = useState("");
  const [currentLang, setCurrentLang] = useState<"KR" | "JP">(getSavedLanguage);

  const translatePage = (targetLang: "KR" | "JP") => {
    setSavedLanguage(targetLang);
    setCurrentLang(targetLang);
    window.dispatchEvent(
      new CustomEvent(LANGUAGE_CHANGE_EVENT, { detail: { lang: targetLang } })
    );
  };

  // ✅ 페이지 키워드 매핑
  const pageMap: Record<string, string> = {
    // 헤더 nav
    "센터소개": "/intro",
    "센터 소개": "/intro",
    "소개": "/intro",
    "사업소개": "/business",
    "사업 소개": "/business",
    "사업": "/business",
    "게시판": "/community",
    "이용안내": "/guide",
    "이용 안내": "/guide",
    "안내": "/guide",

    // 서비스
    "커뮤니티": "/community",
    "게시글": "/community",
    "일기": "/diary",
    "AI일기": "/diary",
    "AI 일기": "/diary",
    "뉴스": "/community?tab=news",      // ✅ 수정
    "소식": "/community?tab=news",      // ✅ 수정
    "게임": "/game",
    "미니게임": "/game",
    "챗봇": "/counseling",
    "AI챗봇": "/counseling",
    "AI 챗봇": "/counseling",
    "대화": "/counseling",
    "상담": "/counseling",

    // 사용자
    "마이페이지": "/mypage",
    "내정보": "/mypage",
    "내 정보": "/mypage",
    "로그인": "/login",
    "회원가입": "/signup",
    "관리자": "/admin/dashboard",
  };

  const handleSearch = () => {
    const trimmed = keyword.trim();
    if (!trimmed) return;

    // 페이지 키워드 매칭
    const matched = Object.entries(pageMap).find(([key]) =>
      trimmed.includes(key)
    );

    if (matched) {
      router.push(matched[1]);
    } else {
      // 통합검색
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }

    setKeyword("");
  };

  return (
    <header
      data-no-translate
      className="sticky top-0 z-50 flex h-[70px] w-full items-center justify-between border-b bg-[#f5f5f5]"
    >
      {/* LEFT LOGO */}
      <div className="flex items-center pl-6 text-2xl font-bold text-black">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-pink-400">🌸</span>
          <span data-i18n="siteName">꽃멍이</span>
        </Link>
      </div>

      {/* CENTER NAV */}
      <nav className="flex gap-10 text-[16px] font-bold text-gray-700">
        <Link href="/intro" data-i18n="navIntro">센터 소개</Link>
        <Link href="/business" data-i18n="navBusiness">사업 소개</Link>
        <Link href="/community" data-i18n="navCommunity">게시판</Link>
        <Link href="/guide" data-i18n="navGuide">이용 안내</Link>
      </nav>

      {/* RIGHT */}
      <div className="flex items-center gap-5 pr-6">

        {/* SEARCH */}
        <div className="flex items-center rounded-full border border-gray-300 bg-white px-3 py-1">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="검색어 입력"
            className="w-[180px] bg-transparent text-sm outline-none"
          />
          <button
            onClick={handleSearch}
            className="ml-2 text-sm font-bold text-blue-500 hover:text-blue-700"
          >
            검색
          </button>
        </div>

        {/* LANGUAGE */}
        <div className="flex overflow-hidden rounded-full border border-gray-300 bg-white text-sm font-bold">
          <button
            onClick={() => translatePage("KR")}
            disabled={currentLang === "KR"}
            className={`px-4 py-1 transition ${
              currentLang === "KR"
                ? "bg-pink-400 text-white"
                : "text-gray-600 hover:bg-pink-50"
            }`}
          >
            {t("langKorean", currentLang)}
          </button>
          <button
            onClick={() => translatePage("JP")}
            disabled={currentLang === "JP"}
            className={`border-l px-4 py-1 transition ${
              currentLang === "JP"
                ? "bg-pink-400 text-white"
                : "text-gray-600 hover:bg-pink-50"
            }`}
          >
            {t("langJapanese", currentLang)}
          </button>
        </div>

        {/* AUTH */}
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              {isAdmin && (
                <button
                  onClick={() => router.push("/admin/dashboard")}
                  className="border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600 transition hover:bg-blue-100"
                >
                  {t("adminMenu", currentLang)}
                </button>
              )}
              <button
                onClick={() => router.push("/mypage")}
                className="text-sm text-black font-semibold hover:text-blue-600 transition"
              >
                <strong>{user?.nickname ?? user?.email ?? t("defaultUser", currentLang)}</strong>
                {currentLang === "JP" ? "さん" : "님"}
              </button>
              <button onClick={logout}>
                {t("logout", currentLang)}
              </button>
            </>
          ) : (
            <Link href="/login">{t("login", currentLang)}</Link>
          )}
        </div>

      </div>
    </header>
  );
}