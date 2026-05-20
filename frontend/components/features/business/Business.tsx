"use client";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

const SERVICES = [
  {
    icon: "✍️",
    titleKey: "serviceDiaryTitle",
    title: "AI 일기 작성",
    descKey: "businessDiaryDesc",
    desc: "어르신의 하루를 기록하면 AI가 소중한 추억으로 요약해 드립니다.",
    color: "bg-green-50 text-green-500",
  },
  {
    icon: "🎮",
    titleKey: "serviceGameTitle",
    title: "미니게임",
    descKey: "businessGameDesc",
    desc: "두뇌 건강을 위한 다양한 미니게임을 즐겨보세요.",
    color: "bg-pink-50 text-pink-500",
  },
  {
    icon: "🤖",
    titleKey: "serviceChatbotTitle",
    title: "AI 챗봇 상담",
    descKey: "businessChatbotDesc",
    desc: "24시간 AI 챗봇이 궁금한 점을 답변해 드립니다.",
    color: "bg-purple-50 text-purple-500",
  },
  {
    icon: "📋",
    titleKey: "serviceCommunityTitle",
    title: "커뮤니티",
    descKey: "businessCommunityDesc",
    desc: "어르신들이 서로 소통하고 정보를 공유하는 공간입니다.",
    color: "bg-blue-50 text-blue-500",
  },
  {
    icon: "🌐",
    titleKey: "businessTranslationTitle",
    title: "다국어 번역",
    descKey: "businessTranslationDesc",
    desc: "한국어, 일본어 등 다양한 언어로 번역 서비스를 제공합니다.",
    color: "bg-yellow-50 text-yellow-500",
  },
  {
    icon: "📰",
    titleKey: "businessNewsTitle",
    title: "뉴스 & 소식",
    descKey: "newsDescription",
    desc: "센터의 새로운 소식과 유용한 정보를 전달해 드립니다.",
    color: "bg-orange-50 text-orange-500",
  },
];

export default function Business() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800" data-i18n="navBusiness">사업 소개</h1>
        <p className="text-sm text-gray-400 mt-1" data-i18n="breadcrumbBusiness">홈 &gt; 사업 소개</p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1 flex flex-col gap-6">

        <p className="text-center text-gray-500 text-sm" data-i18n="businessIntro">
          꽃멍이 센터가 제공하는 다양한 서비스를 소개합니다.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SERVICES.map((service, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-3 hover:shadow-md transition"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${service.color}`}>
                {service.icon}
              </div>
              <h3 className="font-bold text-gray-800" data-i18n={service.titleKey}>{service.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed" data-i18n={service.descKey}>{service.desc}</p>
            </div>
          ))}
        </div>

      </div>

      <Footer />
    </div>
  );
}
