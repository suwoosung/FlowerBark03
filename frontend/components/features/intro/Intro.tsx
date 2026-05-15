"use client";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function Intro() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">센터 소개</h1>
        <p className="text-sm text-gray-400 mt-1">홈 &gt; 센터 소개</p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-8 px-4 flex-1 flex flex-col gap-8">

        {/* 인사말 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">🌸 인사말</h2>
          <p className="text-gray-600 leading-relaxed">
            꽃멍이 센터는 어르신들의 행복하고 건강한 노후를 위해 설립된 기관입니다.
            따뜻한 마음으로 어르신 한 분 한 분을 소중히 모시겠습니다.
          </p>
        </div>

        {/* 설립 목적 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">🎯 설립 목적</h2>
          <ul className="flex flex-col gap-3 text-gray-600 text-sm">
            {[
              "독거노인 및 취약계층 어르신 생활 지원",
              "어르신 사회 참여 및 여가 활동 지원",
              "AI 기술을 활용한 스마트 복지 서비스 제공",
              "지역사회 네트워크 구축 및 협력",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-pink-400 mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* 조직도 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">🏢 조직 안내</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { title: "센터장", name: "홍길동" },
              { title: "부센터장", name: "김철수" },
              { title: "복지팀장", name: "이영희" },
              { title: "IT팀장", name: "박민준" },
            ].map((org, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-gray-50">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 font-bold text-sm">
                  {org.name[0]}
                </div>
                <div>
                  <p className="text-xs text-gray-400">{org.title}</p>
                  <p className="font-semibold text-gray-700">{org.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 오시는 길 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">📍 오시는 길</h2>
          <div className="flex flex-col gap-2 text-sm text-gray-600">
            <p>📮 주소: 서울특별시 종로구 꽃멍이로 123</p>
            <p>📞 전화: 02-123-4567</p>
            <p>📠 팩스: 02-123-4568</p>
            <p>🕘 운영시간: 평일 09:00 ~ 18:00</p>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}