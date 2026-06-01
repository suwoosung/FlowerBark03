"use client";

import { useAuth } from "@/hook/useAuth";
import { translateRealtimeNodes } from "@/lib/realtimeTranslate";
import {
  applyFixedTranslations,
  getSavedLanguage,
  LANGUAGE_CHANGE_EVENT,
  setSavedLanguage,
  t,
} from "@/lib/uiTranslations";
import { Role } from "@/types/role";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setLang } from "@/store/features/settings/langStore";

// ✅ 히라가나 → 가타카나 변환
const toKatakana = (str: string) =>
  str.replace(/[\u3041-\u3096]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) + 0x60)
  );

// ✅ 가타카나 → 히라가나 변환
const toHiragana = (str: string) =>
  str.replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );

export default function Header() {
  const { isLoggedIn, user, logout } = useAuth();

  const router = useRouter();

  // ✅ enum 기반 관리자 체크
  const isAdmin = user?.roleId === Role.ROLE_ADMIN;

  const [keyword, setKeyword] = useState("");

  const [currentLang, setCurrentLang] = useState<"KR" | "JP">(
    getSavedLanguage
  );

  const dispatch = useDispatch();

  const translatePage = async (targetLang: "KR" | "JP") => {
    setSavedLanguage(targetLang);
    setCurrentLang(targetLang);

    // Redux 상태 동기화: preferred_lang (KR/JP) -> settings.lang (ko/jp)
    dispatch(setLang(targetLang === "JP" ? "jp" : "ko"));

    // 고정 UI 번역 적용
    applyFixedTranslations(targetLang);

    // 실시간 노드 번역 적용
    await translateRealtimeNodes(targetLang);

    window.dispatchEvent(
      new CustomEvent(LANGUAGE_CHANGE_EVENT, {
        detail: { lang: targetLang },
      })
    );
  };

  // 페이지 로드 시(혹은 인증 상태 변화 시) 언어 상태 복원/적용을 위한 useEffect 추가
  useEffect(() => {
    const savedLang = getSavedLanguage();
    dispatch(setLang(savedLang === "JP" ? "jp" : "ko"));

    if (savedLang === "JP") {
      applyFixedTranslations(savedLang);
      translateRealtimeNodes(savedLang);
    }
  }, [dispatch]);

  const pageMap: Record<string, string> = {
    // 헤더 nav (한국어)
    "센터소개": "/intro",
    "센터 소개": "/intro",
    "센터": "/intro",
    "소개": "/intro",

    "사업소개": "/business",
    "사업 소개": "/business",
    "사업": "/business",

    "게시판": "/community",

    "이용안내": "/guide",
    "이용 안내": "/guide",
    "이용": "/guide",
    "안내": "/guide",

    // 헤더 nav (가타카나)
    "センター紹介": "/intro",
    "センター": "/intro",
    "紹介": "/intro",

    "事業紹介": "/business",
    "事業": "/business",

    "掲示板": "/community",

    "利用案内": "/guide",
    "案内": "/guide",

    // 헤더 nav (히라가나)
    "せんたーしょうかい": "/intro",
    "せんたー": "/intro",
    "しょうかい": "/intro",

    "じぎょうしょうかい": "/business",
    "じぎょう": "/business",

    "けいじばん": "/community",
    "けいじ": "/community",

    "りようあんない": "/guide",
    "りよう": "/guide",
    "あんない": "/guide",

    // 서비스 (한국어)
    "커뮤니티": "/community",
    "커뮤": "/community",
    "게시글": "/community",

    "일기": "/diary",
    "AI일기": "/diary",
    "AI 일기": "/diary",

    "뉴스": "/community?tab=news",
    "소식": "/community?tab=news",

    "게임": "/game",
    "미니게임": "/game",
    "미니": "/game",

    "챗봇": "/counseling",
    "AI챗봇": "/counseling",
    "AI 챗봇": "/counseling",
    "대화": "/counseling",
    "상담": "/counseling",

    // 서비스 (가타카나)
    "コミュニティ": "/community",
    "コミュ": "/community",
    "投稿": "/community",

    "日記": "/diary",
    "AI日記": "/diary",

    "ニュース": "/community?tab=news",
    "お知らせ": "/community?tab=news",

    "ゲーム": "/game",
    "ミニゲーム": "/game",

    "チャットボット": "/counseling",
    "AIチャット": "/counseling",
    "相談": "/counseling",

    // 서비스 (히라가나)
    "こみゅにてぃ": "/community",
    "こみゅ": "/community",

    "にっき": "/diary",

    "にゅーす": "/community?tab=news",

    "げーむ": "/game",
    "みにげーむ": "/game",

    "ちゃっとぼっと": "/counseling",
    "そうだん": "/counseling",

    // 사용자 (한국어)
    "마이페이지": "/mypage",
    "마이": "/mypage",
    "내정보": "/mypage",
    "내 정보": "/mypage",

    "로그인": "/login",

    "회원가입": "/signup",
    "회원": "/signup",

    "관리자": "/admin/dashboard",

    // 사용자 (가타카나)
    "マイページ": "/mypage",
    "マイ": "/mypage",
    "自分の情報": "/mypage",

    "ログイン": "/login",

    "会員登録": "/signup",

    "管理者": "/admin/dashboard",

    // 사용자 (히라가나)
    "まいぺーじ": "/mypage",
    "まい": "/mypage",

    "じぶんのじょうほう": "/mypage",

    "ろぐいん": "/login",
    "ろぐ": "/login",

    "かいいんとうろく": "/signup",
    "かいいん": "/signup",

    "かんりしゃ": "/admin/dashboard",
    "かんり": "/admin/dashboard",
  };

  const handleSearch = () => {
    const trimmed = keyword.trim();

    // ✅ 2글자 미만 무시
    if (!trimmed || trimmed.length < 2) return;

    const asKatakana = toKatakana(trimmed);

    const asHiragana = toHiragana(trimmed);

    const matched = Object.entries(pageMap).find(([key]) => {
      const keyKatakana = toKatakana(key);

      const keyHiragana = toHiragana(key);

      return (
        key.includes(trimmed) ||
        trimmed.includes(key) ||
        key.includes(asKatakana) ||
        asKatakana.includes(key) ||
        key.includes(asHiragana) ||
        asHiragana.includes(key) ||
        keyKatakana.includes(trimmed) ||
        trimmed.includes(keyKatakana) ||
        keyHiragana.includes(trimmed) ||
        trimmed.includes(keyHiragana) ||
        keyKatakana.includes(asKatakana) ||
        asKatakana.includes(keyKatakana) ||
        keyHiragana.includes(asHiragana) ||
        asHiragana.includes(keyHiragana)
      );
    });

    if (matched) {
      router.push(matched[1]);
    } else {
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
          <Image
            src="/images/FLOWERBARK.png"
            alt="FLOWERBARK"
            width={64}
            height={64}
            className="rounded-full"
          />

          <span data-i18n="siteName">꽃멍이</span>
        </Link>
      </div>

      {/* CENTER NAV */}
      <nav className="flex gap-10 text-[16px] font-bold text-gray-700">
        <Link href="/intro" data-i18n="navIntro">
          센터 소개
        </Link>

        <Link href="/business" data-i18n="navBusiness">
          사업 소개
        </Link>

        <Link href="/community" data-i18n="navCommunity">
          게시판
        </Link>

        <Link href="/guide" data-i18n="navGuide">
          이용 안내
        </Link>
      </nav>

      {/* RIGHT */}
      <div className="flex items-center gap-5 pr-6">
        {/* SEARCH */}
        <div className="flex items-center rounded-full border border-gray-300 bg-white px-3 py-1">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder={
              currentLang === "JP" ? "検索語を入力" : "검색어 입력"
            }
            className="w-[180px] bg-transparent text-sm outline-none"
          />

          <button
            onClick={handleSearch}
            className="ml-2 text-sm font-bold text-blue-500 hover:text-blue-700"
          >
            {currentLang === "JP" ? "検索" : "검색"}
          </button>
        </div>

        {/* LANGUAGE */}
        <div className="flex overflow-hidden rounded-full border border-gray-300 bg-white text-sm font-bold">
          <button
            onClick={() => translatePage("KR")}
            disabled={currentLang === "KR"}
            className={`px-4 py-1 transition ${currentLang === "KR"
              ? "bg-pink-400 text-white"
              : "text-gray-600 hover:bg-pink-50"
              }`}
          >
            {t("langKorean", currentLang)}
          </button>

          <button
            onClick={() => translatePage("JP")}
            disabled={currentLang === "JP"}
            className={`border-l px-4 py-1 transition ${currentLang === "JP"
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
              {/* 관리자 메뉴 */}
              {isAdmin && (
                <button
                  onClick={() => router.push("/admin/dashboard")}
                  className="border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600 transition hover:bg-blue-100"
                >
                  {t("adminMenu", currentLang)}
                </button>
              )}

              {/* 마이페이지 */}
              <button
                onClick={() => router.push("/mypage")}
                className="text-sm font-semibold text-black transition hover:text-blue-600"
              >
                <strong>
                  {user?.nickname ??
                    user?.email ??
                    t("defaultUser", currentLang)}
                </strong>

                {currentLang === "JP" ? "さん" : "님"}
              </button>

              {/* 로그아웃 */}
              <button onClick={logout}>
                {t("logout", currentLang)}
              </button>
            </>
          ) : (
            <Link href="/login">
              {t("login", currentLang)}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}