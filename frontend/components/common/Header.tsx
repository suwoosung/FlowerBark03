"use client";

import { useAuth } from "@/hook/useAuth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const LANG_KEY = "preferred_lang";

export default function Header() {
  const { isLoggedIn, user, logout } = useAuth();
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [currentLang, setCurrentLang] = useState<"KR" | "JP">("KR");
  const [isTranslating, setIsTranslating] = useState(false);

  const translatePage = async (targetLang: "KR" | "JP") => {
    if (isTranslating) return;

    setIsTranslating(true);

    // ✅ data-translate 없이 페이지 전체 텍스트 자동 수집
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          const tag = node.parentElement?.tagName;
          // script, style, input, button 내부 제외
          if (
            tag === "SCRIPT" ||
            tag === "STYLE" ||
            tag === "INPUT" ||
            tag === "TEXTAREA"
          )
            return NodeFilter.FILTER_REJECT;
          if (!node.textContent?.trim()) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        },
      }
    );

    const nodes: Text[] = [];
    while (walker.nextNode()) {
      nodes.push(walker.currentNode as Text);
    }

    const texts = nodes.map((n) => n.textContent || "");

    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texts, targetLang }),
      });

      const data = await res.json();
      console.log("번역 응답:", data);

      if (!data.translatedTexts) return;

      nodes.forEach((node, i) => {
        if (data.translatedTexts[i]) {
          node.textContent = data.translatedTexts[i];
        }
      });

      setCurrentLang(targetLang);
      localStorage.setItem(LANG_KEY, targetLang);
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
    <header className="sticky top-0 z-50 flex h-[70px] w-full items-center justify-between border-b bg-[#f5f5f5]">

      {/* LEFT LOGO */}
      <div className="flex items-center pl-6 text-2xl font-bold text-black">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-pink-400">🌸</span>
          <span>꽃멍이</span>
        </Link>
      </div>

      {/* CENTER NAV */}
      <nav className="flex gap-10 text-[16px] font-bold text-gray-700">
        <Link href="/intro" className="transition hover:text-black">센터 소개</Link>
        <Link href="/business" className="transition hover:text-black">사업 소개</Link>
        <Link href="/community" className="transition hover:text-black">게시판</Link>
        <Link href="/guide" className="transition hover:text-black">이용 안내</Link>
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
            한국어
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
            {isTranslating ? "번역 중..." : "日本語"}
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
}