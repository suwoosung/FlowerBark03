"use client";

import { useAuth } from "@/hook/useAuth";
import { translateRealtimeNodes } from "@/lib/realtimeTranslate";
import {
  applyFixedTranslations,
  getSavedLanguage,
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
  const [isTranslating, setIsTranslating] = useState(false);

  const translatePage = async (targetLang: "KR" | "JP") => {
    if (isTranslating) return;

    setSavedLanguage(targetLang);
    setCurrentLang(targetLang);
    applyFixedTranslations(targetLang);

    setIsTranslating(true);

    try {
      await translateRealtimeNodes(targetLang);
    } catch (err) {
      console.error("번역 실패:", err);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSearch = () => {
    if (keyword.trim()) router.push(`/search?q=${keyword}`);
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
        <Link href="/intro" className="transition hover:text-black" data-i18n="navIntro">센터 소개</Link>
        <Link href="/business" className="transition hover:text-black" data-i18n="navBusiness">사업 소개</Link>
        <Link href="/community" className="transition hover:text-black" data-i18n="navCommunity">게시판</Link>
        <Link href="/guide" className="transition hover:text-black" data-i18n="navGuide">이용 안내</Link>
      </nav>

      {/* RIGHT AREA */}
      <div className="flex items-center gap-5 pr-6">

        {/* 검색창 */}
        <div className="flex items-center rounded-full border border-gray-300 bg-white px-3 py-1 shadow-sm">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="검색어 입력"
            data-i18n-placeholder="searchPlaceholder"
            className="w-[180px] bg-transparent text-sm outline-none"
          />
          <button onClick={handleSearch} className="text-red-500 transition hover:scale-110">
            🔍
          </button>
        </div>

        {/* LANGUAGE SWITCH */}
        <div className="flex overflow-hidden rounded-full border border-gray-300 bg-white text-sm font-bold shadow-sm">
          <button
            onClick={() => translatePage("KR")}
            disabled={isTranslating || currentLang === "KR"}
            className={`px-4 py-1 transition ${
              currentLang === "KR"
                ? "bg-pink-400 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {t("langKorean", currentLang)}
          </button>
          <button
            onClick={() => translatePage("JP")}
            disabled={isTranslating || currentLang === "JP"}
            className={`border-l border-gray-300 px-4 py-1 transition ${
              currentLang === "JP"
                ? "bg-pink-400 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {isTranslating ? t("translating", currentLang) : t("langJapanese", currentLang)}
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
              <button
                onClick={logout}
                className="border border-gray-300 bg-white px-3 py-1 text-xs text-black transition hover:bg-gray-100"
              >
                {t("logout", currentLang)}
              </button>
            </>
          ) : (
            <Link href="/login" className="font-bold text-blue-600 hover:underline">
              {t("login", currentLang)}
            </Link>
          )}
        </div>

      </div>
    </header>
  );
}
