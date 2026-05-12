"use client";

import { useRouter } from "next/navigation";

export default function Unauthorized() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#4a4a4a]">
      
      <div className="w-full max-w-md bg-white rounded-md shadow-xl p-10 text-center">

        <h1 className="text-3xl font-bold text-red-500 mb-4">
          접근 권한이 없습니다
        </h1>

        <p className="text-gray-600 mb-8">
          로그인 후 이용할 수 있는 페이지입니다.
        </p>

        <div className="flex gap-4 justify-center">

          <button
            onClick={() => router.push("/login")}
            className="bg-black text-white px-6 py-2 hover:bg-gray-800"
          >
            로그인
          </button>

          <button
            onClick={() => router.push("/")}
            className="bg-white border border-gray-300 px-6 py-2 hover:bg-gray-100"
          >
            홈으로
          </button>

        </div>

      </div>

    </div>
  );
}