"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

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
  const [newsList, setNewsList] = useState<NewsPost[]>([]);  // ← 추가

  // 뉴스 불러오기
  useEffect(() => {
    fetch("/api/news?page=0&size=4&sort=Latest")
      .then((res) => res.json())
      .then((data) => setNewsList(data.content ?? []))
      .catch((err) => console.error(err));
  }, []);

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
                  className={`h-2 rounded-full transition-all ${i === currentBanner ? "bg-gray-700 w-4" : "bg-gray-400 w-2"
                    }`}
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

              {/* 공지사항 리스트 */}
              <div className="space-y-4">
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

              {/* 이미지형 뉴스 배너 — 첫 번째 뉴스 표시 */}
              <div
                onClick={() => newsList[0] && router.push(`/community/${newsList[0].postId}?tab=news`)}
                className="bg-gray-100 rounded-3xl h-[300px] flex items-center justify-center text-gray-400 relative overflow-hidden group cursor-pointer"
              >
                {newsList[0]?.imageUrl ? (
                  <img
                    src={
                      newsList[0].imageUrl.startsWith("http")
                        ? newsList[0].imageUrl
                        : `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://192.168.10.33:8081"}/test${newsList[0].imageUrl}`
                    }
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="text-8xl opacity-20">📰</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                {newsList[0]?.title ? (
                  <p className="absolute bottom-6 left-6 z-20 text-white font-bold text-xl" data-realtime-translate>
                    {newsList[0].title}
                  </p>
                ) : (
                  <p className="absolute bottom-6 left-6 z-20 text-white font-bold text-xl">
                    <span data-i18n="latestNews">최신 뉴스를 확인하세요</span>
                  </p>
                )}
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
