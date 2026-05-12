"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function FindId() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    emailId: "",
    emailDomain: "naver.com",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5] w-full">
      <Header />
      <main className="flex flex-1 items-center justify-center p-10">
        <section className="relative flex h-[600px] w-full max-w-[1100px] flex-col overflow-hidden rounded-sm shadow-2xl bg-white px-16 py-12">
          <h2 className="mb-10 text-4xl font-bold text-black">아이디 찾기</h2>

          <form className="flex flex-col gap-6">
            {/* 사용자 이름 */}
            <div className="flex items-center gap-4">
              <label className="w-32 text-xl font-bold">사용자 이름 :</label>
              <input name="name" value={form.name} onChange={handleChange} className="h-12 flex-1 bg-[#eeeeee] px-4 outline-none border border-gray-300" />
            </div>

            {/* 연락처 */}
            <div className="flex items-center gap-4">
              <label className="w-32 text-xl font-bold">연락처 :</label>
              <input name="phone" value={form.phone} onChange={handleChange} className="h-12 flex-1 bg-[#eeeeee] px-4 outline-none border border-gray-300" />
            </div>

            {/* 인증번호 받기 버튼 */}
            <div className="flex justify-center my-2">
              <button type="button" className="bg-white border-2 border-gray-400 px-6 py-2 font-bold text-lg hover:bg-gray-100">
                [인증번호 받기 버튼]
              </button>
            </div>

            {/* 이메일 */}
            <div className="flex items-center gap-4">
              <label className="w-32 text-xl font-bold">이메일 :</label>
              <div className="flex-1 flex items-center gap-2">
                <input name="emailId" value={form.emailId} onChange={handleChange} className="h-12 flex-1 bg-[#eeeeee] px-4 outline-none border border-gray-300" />
                <span className="text-xl">@</span>
                <select name="emailDomain" value={form.emailDomain} onChange={handleChange} className="h-12 w-[200px] bg-[#eeeeee] px-4 border border-gray-300">
                  <option value="naver.com">선택하기(naver.com)</option>
                  <option value="direct">직접입력</option>
                </select>
              </div>
            </div>
          </form>

          {/* 하단 버튼 바 */}
          <div className="absolute bottom-0 left-0 flex w-full items-center justify-center gap-4 bg-[#888888] py-5">
            <button className="bg-white px-16 py-2 font-bold text-gray-700 text-xl border border-gray-300 hover:bg-gray-100">확인</button>
            <button onClick={() => router.back()} className="bg-white px-16 py-2 font-bold text-gray-700 text-xl border border-gray-300 hover:bg-gray-100">취소</button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}