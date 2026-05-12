"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function FindPassword() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    username: "",
    phone: "",
    email: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfaf5] w-full">
      <Header />
      <main className="flex flex-1 items-center justify-center p-10">
        <section className="relative flex h-[650px] w-full max-w-[1100px] flex-col overflow-hidden rounded-sm shadow-2xl bg-white px-16 py-12">
          <h2 className="mb-10 text-4xl font-bold text-black">비밀번호 찾기</h2>

          <form className="flex flex-col gap-5">
            {/* 사용자 이름 */}
            <div className="flex items-center gap-4">
              <label className="w-48 text-xl font-bold">사용자 이름 :</label>
              <input name="name" value={form.name} onChange={handleChange} className="h-12 flex-1 bg-[#eeeeee] px-4 border border-gray-300" />
            </div>

            {/* 아이디 */}
            <div className="flex items-center gap-4">
              <label className="w-48 text-xl font-bold">아이디 :</label>
              <input name="username" value={form.username} onChange={handleChange} className="h-12 flex-1 bg-[#eeeeee] px-4 border border-gray-300" />
            </div>

            {/* 재설정 방법 선택 */}
            <div className="flex items-center gap-4">
              <label className="w-48 text-xl font-bold">비밀번호 재설정 방법 :</label>
              <div className="flex gap-2">
                <button type="button" className="bg-[#666666] text-white px-4 py-2 text-sm font-bold">이메일로 링크 받기</button>
                <button type="button" className="bg-[#666666] text-white px-4 py-2 text-sm font-bold">연락처로 코드받기</button>
              </div>
            </div>

            {/* 이메일 주소 표시 */}
            <div className="flex items-center gap-4">
              <label className="w-48 text-xl font-bold text-gray-800">이메일 주소 표시 또는 입력란</label>
              <input name="email" value={form.email} onChange={handleChange} className="h-12 flex-1 border border-gray-300 px-4" />
            </div>

            {/* 연락처 */}
            <div className="flex items-center gap-4">
              <label className="w-48 text-xl font-bold text-gray-800">연락처 :</label>
              <input name="phone" value={form.phone} onChange={handleChange} className="h-12 flex-1 bg-[#eeeeee] px-4 border border-gray-300" />
            </div>
          </form>

          {/* 하단 버튼 바는 디자인안에 명시되지 않았으나 일관성을 위해 추가 가능 */}
          <div className="absolute bottom-0 left-0 flex w-full items-center justify-center gap-4 bg-[#888888] py-5">
             <button className="bg-white px-16 py-2 font-bold text-gray-700 text-xl border border-gray-300">확인</button>
             <button onClick={() => router.back()} className="bg-white px-16 py-2 font-bold text-gray-700 text-xl border border-gray-300">취소</button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}