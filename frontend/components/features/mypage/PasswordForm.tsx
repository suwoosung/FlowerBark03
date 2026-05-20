"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import clientAxios from "@/lib/clientAxios";

export default function PasswordForm() {
  const router = useRouter();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordCheck, setNewPasswordCheck] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !newPasswordCheck) {
      alert("모든 항목을 입력해 주세요.");
      return;
    }

    if (newPassword !== newPasswordCheck) {
      alert("새 비밀번호가 일치하지 않습니다.");
      return;
    }

    if (newPassword.length < 4) {
      alert("비밀번호는 최소 4자 이상이어야 합니다.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await clientAxios.put("/user/password", {
        currentPassword,
        newPassword,
      });

      setMessage("비밀번호가 변경되었습니다.");

      setCurrentPassword("");
      setNewPassword("");
      setNewPasswordCheck("");
    } catch (err: any) {
      console.error(err);

      setMessage(
        err?.response?.data?.message ||
          "비밀번호 변경 중 오류가 발생했습니다."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      {/* 💡 헤더를 컴포넌트 내부 상단에 배치 */}
      <Header />

      {/* 타이틀 영역 */}
      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">비밀번호 변경</h1>
        <p className="text-sm text-gray-400 mt-1">
          마이페이지 &gt; 비밀번호 변경
        </p>
      </div>

      {/* 중앙 폼 영역 */}
      <div className="max-w-2xl mx-auto w-full py-8 px-4 flex-1">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5">
          
          {/* 현재 비밀번호 */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              현재 비밀번호
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* 새 비밀번호 */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              새 비밀번호
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* 새 비밀번호 확인 */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              새 비밀번호 확인
            </label>
            <input
              type="password"
              value={newPasswordCheck}
              onChange={(e) => setNewPasswordCheck(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* 메시지 */}
          {message && (
            <p
              className={`text-sm text-center ${
                message.includes("오류") || message.includes("일치")
                  ? "text-red-400"
                  : "text-green-500"
              }`}
            >
              {message}
            </p>
          )}

          {/* 변경 버튼 */}
          <button
            onClick={handleChangePassword}
            disabled={loading}
            className="w-full py-3 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 disabled:opacity-50 transition"
          >
            {loading ? "변경 중..." : "비밀번호 변경"}
          </button>

          {/* 뒤로가기 */}
          <button
            onClick={() => router.back()}
            className="w-full py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition"
          >
            돌아가기
          </button>
        </div>
      </div>

      {/* 💡 푸터를 컴포넌트 내부 하단에 배치 */}
      <Footer />
    </div>
  );
}