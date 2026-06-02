"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { BACKEND_BASE } from "@/lib/apiBase";
import { applyFixedTranslations, LANGUAGE_CHANGE_EVENT } from "@/lib/uiTranslations";
import { translateRealtimeNodes } from "@/lib/realtimeTranslate";

interface NewsPost {
  postId: number;
  title: string;
  createdAt: string;
  imageUrl?: string;
}

const BANNERS = [
  {
    bg: "bg-[#E0F2FE]",
    badgeKey: "bannerGuideBadge",
    badge: "이용안내",
    badgeColor: "text-blue-600",
    titleKey: "bannerGuideTitle",
    title: "따뜻한 기술로",
    highlightKey: "bannerGuideHighlight",
    highlight: "어르신과 함께",
    highlightColor: "text-blue-500",
    descKey: "bannerGuideDesc",
    desc: "합니다",
    buttonKey: "bannerGuideButton",
    buttonText: "이용 안내 보러가기 →",
    buttonLink: "/guide",
    emoji: "🐶",
  },
  {
    bg: "bg-[#DCFCE7]",
    badgeKey: "bannerDiaryBadge",
    badge: "AI 일기 서비스",
    badgeColor: "text-green-600",
    titleKey: "bannerDiaryTitle",
    title: "오늘 하루를 기록하면",
    highlightKey: "bannerDiaryHighlight",
    highlight: "AI가 추억으로",
    highlightColor: "text-green-500",
    descKey: "bannerDiaryDesc",
    desc: "요약해 드려요",
    buttonKey: "bannerDiaryButton",
    buttonText: "일기 쓰러 가기 →",
    buttonLink: "/diary",
    emoji: "✍️",
  },
  {
    bg: "bg-[#FCE7F3]",
    badgeKey: "bannerGameBadge",
    badge: "미니게임 오픈",
    badgeColor: "text-pink-600",
    titleKey: "bannerGameTitle",
    title: "두뇌 건강을 위한",
    highlightKey: "bannerGameHighlight",
    highlight: "미니게임",
    highlightColor: "text-pink-500",
    descKey: "bannerGameDesc",
    desc: "을 즐겨보세요",
    buttonKey: "bannerGameButton",
    buttonText: "게임 입장하기 →",
    buttonLink: "/game",
    emoji: "🎮",
  },
  {
    bg: "bg-[#EDE9FE]",
    badgeKey: "bannerChatbotBadge",
    badge: "AI 챗봇 상담",
    badgeColor: "text-purple-600",
    titleKey: "bannerChatbotTitle",
    title: "궁금한 점을 물어보세요",
    highlightKey: "bannerChatbotHighlight",
    highlight: "AI가 실시간으로",
    highlightColor: "text-purple-500",
    descKey: "bannerChatbotDesc",
    desc: "답변해 드립니다",
    buttonKey: "bannerChatbotButton",
    buttonText: "대화 시작하기 →",
    buttonLink: "/counseling",
    emoji: "🤖",
  },
];

export default function MainPage() {
  const router = useRouter();
  const [currentBanner, setCurrentBanner] = useState(0);
  const [newsList, setNewsList] = useState<NewsPost[]>([]);

  // BACKEND_BASE is provided by lib/apiBase

  // ✅ useEffect 1: 뉴스 fetch + 언어 이벤트 리스너
  useEffect(() => {
    const savedLang = localStorage.getItem("preferred_lang") === "JP" ? "JP" : "KR";

    fetch("/api/news?page=0&size=4&sort=Latest&lang=ko", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP 에러! 상태코드: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setNewsList(data.content ?? data ?? []);
        setTimeout(() => {
          applyFixedTranslations(savedLang);
          translateRealtimeNodes(savedLang);
        }, 100);
      })
      .catch((err) => console.error("뉴스 데이터를 가져오는 중 오류:", err));

    const handleLangChange = (e: Event) => {
      const lang = (e as CustomEvent).detail?.lang;
      if (lang) {
        applyFixedTranslations(lang);
        translateRealtimeNodes(lang);
      }
    };

    window.addEventListener(LANGUAGE_CHANGE_EVENT, handleLangChange);
    return () => window.removeEventListener(LANGUAGE_CHANGE_EVENT, handleLangChange);
  }, []);

  // ✅ useEffect 2: 배너 전환 시 번역 재적용
  useEffect(() => {
    const savedLang = localStorage.getItem("preferred_lang") === "JP" ? "JP" : "KR";
    setTimeout(() => {
      applyFixedTranslations(savedLang);
      translateRealtimeNodes(savedLang);
    }, 50);
  }, [currentBanner]);

  const handlePrev = () => {
    setCurrentBanner((prev) => (prev === 0 ? BANNERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentBanner((prev) => (prev === BANNERS.length - 1 ? 0 : prev + 1));
  };

  const banner = BANNERS[currentBanner];

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5] text-[#333] antialiased">
      <Header />

      <main className="flex-1">
        {/* 섹션 1: 메인 배너 — 슬라이더 */}
        <section className={`relative h-[500px] ${banner.bg} flex items-center justify-center overflow-hidden transition-colors duration-500`}>
          <div className="max-w-6xl w-full px-6 flex flex-col md:flex-row items-center justify-between">
            <div className="text-left">
              <span className={`bg-white px-4 py-1 rounded-full text-sm font-bold ${banner.badgeColor} mb-4 inline-block shadow-sm`}>
                <span data-i18n={banner.badgeKey}>{banner.badge}</span>
              </span>
              <h2 className="text-5xl font-extrabold leading-tight mb-6 text-gray-900">
                <span data-i18n={banner.titleKey}>{banner.title}</span> <br />
                <span className={banner.highlightColor} data-i18n={banner.highlightKey}>{banner.highlight}</span>{" "}
                <span data-i18n={banner.descKey}>{banner.desc}</span>
              </h2>
              <button
                onClick={() => router.push(banner.buttonLink)}
                className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-all"
              >
                <span data-i18n={banner.buttonKey}>{banner.buttonText}</span>
              </button>
            </div>

            <div className="hidden md:block w-[400px] h-[300px] relative">
              <div className="text-[180px] animate-bounce text-center">{banner.emoji}</div>
            </div>
          </div>

          {/* 좌우 화살표 + 점 인디케이터 */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
            <button
              onClick={handlePrev}
              className="w-9 h-9 rounded-full bg-white/80 shadow flex items-center justify-center text-gray-600 hover:bg-white transition text-lg"
            >
              ←
            </button>

            <div className="flex gap-2">
              {BANNERS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentBanner(i)}
                  className={`h-2 rounded-full transition-all ${i === currentBanner ? "bg-gray-700 w-4" : "bg-gray-400 w-2"}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-9 h-9 rounded-full bg-white/80 shadow flex items-center justify-center text-gray-600 hover:bg-white transition text-lg"
            >
              →
            </button>
          </div>
        </section>

        {/* 섹션 2: 핵심 서비스 */}
        <section className="py-24 max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-12 text-center" data-i18n="mainServices">FlowerBark 주요 서비스</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              onClick={() => router.push("/community?tab=community")}
              className="bg-blue-500 p-8 rounded-3xl shadow-sm border border-blue-400 hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">📋</div>
              <h4 className="text-xl font-bold mb-3 text-white" data-i18n="serviceCommunityTitle">커뮤니티</h4>
              <p className="text-blue-100 text-sm mb-6" data-i18n="serviceCommunityDesc">다양한 정보를 공유하고 소통하는 공간입니다.</p>
              <span className="text-white font-bold text-sm" data-i18n="serviceCommunityButton">게시판 이동 →</span>
            </div>

            <div
              onClick={() => router.push("/diary")}
              className="bg-green-500 p-8 rounded-3xl shadow-sm border border-green-400 hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">✍️</div>
              <h4 className="text-xl font-bold mb-3 text-white" data-i18n="serviceDiaryTitle">AI 일기 작성</h4>
              <p className="text-green-100 text-sm mb-6" data-i18n="serviceDiaryDesc">오늘 하루를 기록하면 AI가 소중한 추억으로 요약해 드려요.</p>
              <span className="text-white font-bold text-sm" data-i18n="serviceDiaryButton">일기 쓰기 →</span>
            </div>

            <div
              onClick={() => router.push("/game")}
              className="bg-pink-500 p-8 rounded-3xl shadow-sm border border-pink-400 hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">🎮</div>
              <h4 className="text-xl font-bold mb-3 text-white" data-i18n="serviceGameTitle">미니게임</h4>
              <p className="text-pink-100 text-sm mb-6" data-i18n="serviceGameDesc">Temporalis Online 대기실에서 게임을 즐겨보세요.</p>
              <span className="text-white font-bold text-sm" data-i18n="serviceGameButton">입장하기 →</span>
            </div>

            <div
              onClick={() => router.push("/counseling")}
              className="bg-purple-500 p-8 rounded-3xl shadow-sm border border-purple-400 hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">🤖</div>
              <h4 className="text-xl font-bold mb-3 text-white" data-i18n="serviceChatbotTitle">AI 챗봇</h4>
              <p className="text-purple-100 text-sm mb-6" data-i18n="serviceChatbotDesc">궁금한 점을 묻고 AI와 실시간으로 대화를 나눠보세요.</p>
              <span className="text-white font-bold text-sm" data-i18n="serviceChatbotButton">대화 시작 →</span>
            </div>
          </div>
        </section>

        {/* 섹션 3: 뉴스 및 소식 */}
        <section className="bg-white py-24 border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h3 className="text-3xl font-bold mb-2 text-gray-900" data-i18n="newsAndUpdates">뉴스 및 소식</h3>
                <p className="text-gray-500" data-i18n="newsDescription">센터의 새로운 소식과 유용한 정보를 전달해 드립니다.</p>
              </div>
              <button
                onClick={() => router.push("/community?tab=news")}
                className="text-sm font-bold text-gray-400 hover:text-gray-900"
              >
                <span data-i18n="viewAll">전체보기 +</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
              {/* 공지사항 리스트 */}
              <div className="space-y-4 flex flex-col justify-start">
                {newsList.length === 0 ? (
                  <p className="text-sm text-gray-400 py-4" data-i18n="noNews">등록된 뉴스가 없습니다.</p>
                ) : (
                  newsList.map((news) => (
                    <div
                      key={news.postId}
                      onClick={() => router.push(`/community/${news.postId}?tab=news`)}
                      className="flex justify-between items-center p-5 rounded-2xl hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                    >
                      <span className="font-medium text-gray-800 line-clamp-1" data-realtime-translate>{news.title}</span>
                      <span className="text-sm text-gray-400 shrink-0 ml-4">
                        {news.createdAt?.slice(0, 10)}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* 이미지형 뉴스 배너 영역 */}
              <div
                onClick={() => newsList[0] && router.push(`/community/${newsList[0].postId}?tab=news`)}
                className="bg-[#E6F1FB] rounded-3xl min-h-[320px] lg:h-full w-full flex items-center justify-center relative overflow-hidden group cursor-pointer"
              >
                {newsList[0]?.imageUrl ? (
                  <img
                    src={(() => {
                      const raw = newsList[0].imageUrl!;
                      // URL 공백/특수문자 인코딩 헬퍼
                      const safeUrl = (url: string) => {
                        try {
                          // 이미 완전한 URL이면 URL 객체로 파싱 후 href 반환 (자동 인코딩)
                          return new URL(url).href;
                        } catch {
                          // 상대경로면 슬래시 기준으로 각 세그먼트만 인코딩
                          return url.split("/").map((seg) => encodeURIComponent(seg)).join("/");
                        }
                      };

                      let resolved: string;
                      if (raw.startsWith("http")) {
                        resolved = raw;
                      } else if (raw.startsWith("/api/uploads")) {
                        resolved = `${BACKEND_BASE}${raw}`;
                      } else if (raw.startsWith("/uploads")) {
                        resolved = `${BACKEND_BASE}/api${raw}`;
                      } else if (raw.startsWith("/test")) {
                        resolved = `${BACKEND_BASE}${raw.replace("/test", "/api/uploads")}`;
                      } else {
                        resolved = `${BACKEND_BASE}/api/uploads/news/${raw}`;
                      }

                      return safeUrl(resolved);
                    })()}
                    
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      console.error("실패한 이미지 최종 소스 주소:", e.currentTarget.src);
                      // 중복 에러 방지
                      e.currentTarget.onerror = null;
                      // 서버에서 이미지를 못 가져올 경우 로컬 폴백 SVG 사용
                      e.currentTarget.src = "/images/placeholder-news.svg";
                      e.currentTarget.classList.add("object-contain", "bg-[#E6F1FB]");
                    }}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#E6F1FB]">
                    <svg width="120" height="120" viewBox="0 0 72 72" fill="none">
                      <rect x="8" y="12" width="56" height="48" rx="4" fill="#B5D4F4" />
                      <rect x="14" y="20" width="24" height="16" rx="2" fill="#378ADD" />
                      <rect x="14" y="40" width="44" height="4" rx="2" fill="#85B7EB" />
                      <rect x="14" y="48" width="36" height="4" rx="2" fill="#85B7EB" />
                      <rect x="42" y="20" width="16" height="16" rx="2" fill="#185FA5" />
                    </svg>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
                <p className="absolute bottom-6 left-6 right-6 z-20 text-white font-bold text-xl line-clamp-2">
                  {newsList[0]?.title ?? "최신 뉴스를 확인하세요"}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}