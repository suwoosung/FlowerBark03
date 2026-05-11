"use client";

import { useRouter } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function MainPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5] text-[#333] antialiased">
      <Header />

      <main className="flex-1">
        {/* 섹션 1: 메인 배너 */}
        <section className="h-[500px] bg-[#E0F2FE] flex items-center justify-center overflow-hidden">
          <div className="max-w-6xl w-full px-6 flex flex-col md:flex-row items-center justify-between">
            <div className="text-left">
              <span className="bg-white px-4 py-1 rounded-full text-sm font-bold text-blue-600 mb-4 inline-block shadow-sm">
                2026 직무교육 안내
              </span>
              <h2 className="text-5xl font-extrabold leading-tight mb-6 text-gray-900">
                따뜻한 기술로 <br /> <span className="text-blue-500">어르신과 함께</span> 합니다
              </h2>
              <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-all">
                신청 및 교육기간 확인하기 →
              </button>
            </div>
            <div className="hidden md:block w-[400px] h-[300px] relative">
              <div className="text-[180px] animate-bounce text-center">🐶</div>
            </div>
          </div>
        </section>

        {/* 섹션 2: 핵심 서비스 */}
        <section className="py-24 max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-12 text-center">FlowerBark 주요 서비스</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* 1. 커뮤니티 게시판 */}
            <div
              onClick={() => router.push("/community?tab=community")}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-2xl mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">📋</div>
              <h4 className="text-xl font-bold mb-3">커뮤니티</h4>
              <p className="text-gray-500 text-sm mb-6">다양한 정보를 공유하고 소통하는 공간입니다.</p>
              <span className="text-blue-500 font-bold text-sm">게시판 이동 →</span>
            </div>

            {/* 2. AI 일기 작성 */}
            <div
              onClick={() => router.push("/diary")}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all cursor-pointer group border-t-4 border-t-green-400"
            >
              <div className="w-14 h-14 bg-green-50 rounded-2xl mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">✍️</div>
              <h4 className="text-xl font-bold mb-3">AI 일기 작성</h4>
              <p className="text-gray-500 text-sm mb-6">오늘 하루를 기록하면 AI가 소중한 추억으로 요약해 드려요.</p>
              <span className="text-green-600 font-bold text-sm">일기 쓰기 →</span>
            </div>

            {/* 3. 미니게임 */}
            <div
              onClick={() => router.push("/game")}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all cursor-pointer group border-t-4 border-t-pink-400"
            >
              <div className="w-14 h-14 bg-pink-50 rounded-2xl mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">🎮</div>
              <h4 className="text-xl font-bold mb-3">미니게임</h4>
              <p className="text-gray-500 text-sm mb-6">Temporalis Online 대기실에서 게임을 즐겨보세요.</p>
              <span className="text-pink-500 font-bold text-sm">입장하기 →</span>
            </div>

            {/* 4. AI 챗봇 */}
            <div
              onClick={() => router.push("/counseling")}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 bg-purple-50 rounded-2xl mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">🤖</div>
              <h4 className="text-xl font-bold mb-3">AI 챗봇</h4>
              <p className="text-gray-500 text-sm mb-6">궁금한 점을 묻고 AI와 실시간으로 대화를 나눠보세요.</p>
              <span className="text-purple-600 font-bold text-sm">대화 시작 →</span>
            </div>

          </div>
        </section>

        {/* 섹션 3: 뉴스 및 소식 */}
        <section className="bg-white py-24 border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h3 className="text-3xl font-bold mb-2 text-gray-900">뉴스 및 소식</h3>
                <p className="text-gray-500">센터의 새로운 소식과 유용한 정보를 전달해 드립니다.</p>
              </div>
              {/* 전체보기 → 뉴스 탭으로 이동 */}
              <button
                onClick={() => router.push("/community?tab=news")}
                className="text-sm font-bold text-gray-400 hover:text-gray-900"
              >
                전체보기 +
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* 공지사항 리스트 - 클릭 시 뉴스 탭으로 이동 */}
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    onClick={() => router.push("/community?tab=news")}
                    className="flex justify-between items-center p-5 rounded-2xl hover:bg-gray-50 transition-colors border-b border-gray-50 cursor-pointer"
                  >
                    <span className="font-medium text-gray-800">[공지] 2026년 상반기 시스템 점검 안내</span>
                    <span className="text-sm text-gray-400">2026.05.11</span>
                  </div>
                ))}
              </div>

              {/* 이미지형 뉴스 배너 - 클릭 시 뉴스 탭으로 이동 */}
              <div
                onClick={() => router.push("/community?tab=news")}
                className="bg-gray-100 rounded-3xl h-[300px] flex items-center justify-center text-gray-400 relative overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10"></div>
                <p className="absolute bottom-6 left-6 z-20 text-white font-bold text-xl">
                  독거노인종합지원센터 <br /> 안전관리 시스템 고도화
                </p>
                <div className="text-8xl opacity-20">📰</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}