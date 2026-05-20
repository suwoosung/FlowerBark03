"use client";

import { useState } from "react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

const FAQS = [
  { qKey: "guideFaqSignupQ", q: "회원가입은 어떻게 하나요?", aKey: "guideFaqSignupA", a: "우측 상단 로그인 버튼을 클릭 후 회원가입을 진행해 주세요." },
  { qKey: "guideFaqDiaryQ", q: "AI 일기는 어떻게 사용하나요?", aKey: "guideFaqDiaryA", a: "로그인 후 일기 메뉴에서 오늘의 일기를 작성하면 AI가 자동으로 요약해 드립니다." },
  { qKey: "guideFaqPostQ", q: "게시글은 누구나 작성할 수 있나요?", aKey: "guideFaqPostA", a: "커뮤니티 게시판은 누구나 작성 가능합니다." },
  { qKey: "guideFaqTranslationQ", q: "번역 기능은 어떻게 사용하나요?", aKey: "guideFaqTranslationA", a: "상단 헤더의 한국어/日本語 버튼을 클릭하면 페이지 전체가 번역됩니다." },
  { qKey: "guideFaqChatbotQ", q: "AI 챗봇은 어떤 질문이든 답변해 주나요?", aKey: "guideFaqChatbotA", a: "일반적인 복지 관련 질문에 답변 드립니다. 전문 의료 상담은 별도 문의 바랍니다." },
];

export default function Guide() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800" data-i18n="navGuide">이용 안내</h1>
        <p className="text-sm text-gray-400 mt-1" data-i18n="breadcrumbGuide">홈 &gt; 이용 안내</p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1 flex flex-col gap-8">

        {/* 이용 방법 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6" data-i18n="guideHowToTitle">📋 이용 방법</h2>
          <div className="flex flex-col gap-4">
            {[
              { step: "01", titleKey: "guideStepSignupTitle", title: "회원가입", descKey: "guideStepSignupDesc", desc: "이메일로 간편하게 가입하세요." },
              { step: "02", titleKey: "guideStepLoginTitle", title: "로그인", descKey: "guideStepLoginDesc", desc: "가입한 이메일과 비밀번호로 로그인하세요." },
              { step: "03", titleKey: "guideStepServiceTitle", title: "서비스 이용", descKey: "guideStepServiceDesc", desc: "일기, 게임, 챗봇 등 다양한 서비스를 이용하세요." },
              { step: "04", titleKey: "guideStepCommunityTitle", title: "커뮤니티 참여", descKey: "guideStepCommunityDesc", desc: "게시판에서 다른 어르신들과 소통하세요." },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold shrink-0">
                  {item.step}
                </div>
                <div>
                  <p className="font-bold text-gray-800" data-i18n={item.titleKey}>{item.title}</p>
                  <p className="text-sm text-gray-500" data-i18n={item.descKey}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6" data-i18n="guideFaqTitle">❓ 자주 묻는 질문</h2>
          <div className="flex flex-col gap-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
                >
                  <span>Q. <span data-i18n={faq.qKey}>{faq.q}</span></span>
                  <span className="text-gray-400">{openIndex === i ? "▲" : "▼"}</span>
                </button>
                {openIndex === i && (
                  <div className="px-5 py-4 bg-gray-50 text-sm text-gray-600 border-t border-gray-100">
                    A. <span data-i18n={faq.aKey}>{faq.a}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 문의 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4" data-i18n="contact">문의하기</h2>
          <div className="flex flex-col gap-2 text-sm text-gray-600">
            <p>📞 <span data-i18n="phoneLabel">전화:</span> 02-123-4567</p>
            <p>📧 <span data-i18n="emailLabel">이메일:</span> contact@flowerbark.kr</p>
            <p>🕘 <span data-i18n="hoursLabel">운영시간:</span> <span data-i18n="weekdayHours">평일 09:00 ~ 18:00</span></p>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}
