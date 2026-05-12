"use client";

import { useState } from "react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

const FAQS = [
  { q: "회원가입은 어떻게 하나요?", a: "우측 상단 로그인 버튼을 클릭 후 회원가입을 진행해 주세요." },
  { q: "AI 일기는 어떻게 사용하나요?", a: "로그인 후 일기 메뉴에서 오늘의 일기를 작성하면 AI가 자동으로 요약해 드립니다." },
  { q: "게시글은 누구나 작성할 수 있나요?", a: "커뮤니티 게시판은 누구나 작성 가능합니다." },
  { q: "번역 기능은 어떻게 사용하나요?", a: "상단 헤더의 한국어/日本語 버튼을 클릭하면 페이지 전체가 번역됩니다." },
  { q: "AI 챗봇은 어떤 질문이든 답변해 주나요?", a: "일반적인 복지 관련 질문에 답변 드립니다. 전문 의료 상담은 별도 문의 바랍니다." },
];

export default function Guide() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">이용 안내</h1>
        <p className="text-sm text-gray-400 mt-1">홈 &gt; 이용 안내</p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1 flex flex-col gap-8">

        {/* 이용 방법 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">📋 이용 방법</h2>
          <div className="flex flex-col gap-4">
            {[
              { step: "01", title: "회원가입", desc: "이메일로 간편하게 가입하세요." },
              { step: "02", title: "로그인", desc: "가입한 이메일과 비밀번호로 로그인하세요." },
              { step: "03", title: "서비스 이용", desc: "일기, 게임, 챗봇 등 다양한 서비스를 이용하세요." },
              { step: "04", title: "커뮤니티 참여", desc: "게시판에서 다른 어르신들과 소통하세요." },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold shrink-0">
                  {item.step}
                </div>
                <div>
                  <p className="font-bold text-gray-800">{item.title}</p>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">❓ 자주 묻는 질문</h2>
          <div className="flex flex-col gap-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
                >
                  <span>Q. {faq.q}</span>
                  <span className="text-gray-400">{openIndex === i ? "▲" : "▼"}</span>
                </button>
                {openIndex === i && (
                  <div className="px-5 py-4 bg-gray-50 text-sm text-gray-600 border-t border-gray-100">
                    A. {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 문의 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">📞 문의하기</h2>
          <div className="flex flex-col gap-2 text-sm text-gray-600">
            <p>📞 전화: 02-123-4567</p>
            <p>📧 이메일: contact@flowerbark.kr</p>
            <p>🕘 운영시간: 평일 09:00 ~ 18:00</p>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}