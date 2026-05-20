"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { useAuth } from "@/hook/useAuth";
import { updateUser } from "@/store/features/auth/authStore";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import clientAxios from "@/lib/clientAxios";

export default function MyPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { user, logout } = useAuth();

  const [nickname, setNickname] = useState(user?.nickname ?? "");
  const [email] = useState(user?.email ?? "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // 프로필 수정
  const handleUpdate = async () => {
    if (!nickname.trim()) {
      alert("닉네임을 입력해 주세요.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await clientAxios.put("/user/profile", {
        nickname,
      });

      const updatedUser = response.data;

      // 기존 user 유지 + 변경 데이터 병합
      dispatch(
        updateUser({
          ...user,
          ...updatedUser,
          nickname,
        })
      );

      setMessage("프로필이 수정되었습니다.");

    } catch (err) {
      console.error(err);
      setMessage("수정 중 오류가 발생했습니다.");

    } finally {
      setLoading(false);
    }
  };

  // 회원 탈퇴
  const handleDeleteAccount = async () => {
    const ok = confirm("정말 탈퇴하시겠습니까?");

    if (!ok) return;

    try {
      await clientAxios.delete("/user");

      logout();

      router.push("/");

    } catch (err) {
      console.error(err);
      alert("회원 탈퇴 중 오류가 발생했습니다.");
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      {/* 페이지 타이틀 */}
      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          마이페이지
        </h1>

        <p className="text-sm text-gray-400 mt-1">
          홈 &gt; 마이페이지
        </p>
      </div>

      <div className="max-w-2xl mx-auto w-full py-8 px-4 flex-1">

        {/* 프로필 카드 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-6">

          {/* 프로필 영역 */}
          <div className="flex items-center gap-4">

            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 text-2xl font-bold">
              {(user?.nickname || nickname)?.[0] ??
                user?.email?.[0] ??
                "U"}
            </div>

            <div>
              <p className="font-bold text-gray-800 text-lg">
                {user?.nickname || nickname || "사용자"}
              </p>

              <p className="text-sm text-gray-400">
                {user?.email}
              </p>
            </div>

          </div>

          <hr className="border-gray-100" />

          {/* 닉네임 수정 */}
          <div className="flex flex-col gap-2">

            <label className="text-sm font-medium text-gray-600">
              닉네임
            </label>

            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="닉네임 입력"
              className="px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
            />

          </div>

          {/* 이메일 */}
          <div className="flex flex-col gap-2">

            <label className="text-sm font-medium text-gray-600">
              이메일
            </label>

            <input
              type="email"
              value={email}
              readOnly
              className="px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 text-sm text-gray-400 outline-none cursor-not-allowed"
            />

          </div>

          {/* 메시지 */}
          {message && (
            <p
              className={`text-sm text-center ${
                message.includes("오류")
                  ? "text-red-400"
                  : "text-green-500"
              }`}
            >
              {message}
            </p>
          )}

          {/* 저장 버튼 */}
          <button
            onClick={handleUpdate}
            disabled={loading}
            className="w-full py-3 bg-blue-500 text-white rounded-xl text-sm font-bold hover:bg-blue-600 disabled:opacity-50 transition"
          >
            {loading ? "저장 중..." : "프로필 저장"}
          </button>

          <hr className="border-gray-100" />

          {/* 하단 메뉴 */}
          <div className="flex justify-between items-center">

            <button
              onClick={() => router.push("/mypage/password")}
              className="text-sm text-gray-500 hover:text-gray-800 transition underline"
            >
              비밀번호 변경
            </button>

            <button
              onClick={handleDeleteAccount}
              className="text-sm text-red-400 hover:text-red-600 transition"
            >
              회원 탈퇴
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </div>
  );
}