"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import clientAxios from "@/lib/clientAxios";
import { getSavedLanguage, t } from "@/lib/uiTranslations";

type PasswordMessageKey = "passwordChanged" | "passwordChangeError";

export default function PasswordForm() {
  const router = useRouter();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordCheck, setNewPasswordCheck] = useState("");

  const [loading, setLoading] = useState(false);
  const [messageKey, setMessageKey] = useState<PasswordMessageKey | "">("");

  const handleChangePassword = async () => {
    const currentLang = getSavedLanguage();

    if (!currentPassword || !newPassword || !newPasswordCheck) {
      alert(t("passwordAllRequired", currentLang));
      return;
    }

    if (newPassword !== newPasswordCheck) {
      alert(t("passwordMismatch", currentLang));
      return;
    }

    if (newPassword.length < 4) {
      alert(t("passwordTooShort", currentLang));
      return;
    }

    setLoading(true);
    setMessageKey("");

    try {
      await clientAxios.put("/user/password", {
        currentPassword,
        newPassword,
      });

      setMessageKey("passwordChanged");

      setCurrentPassword("");
      setNewPassword("");
      setNewPasswordCheck("");
    } catch (err) {
      console.error(err);
      setMessageKey("passwordChangeError");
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
        <h1 className="text-2xl font-bold text-gray-800" data-i18n="changePassword">비밀번호 변경</h1>
        <p className="text-sm text-gray-400 mt-1" data-i18n="breadcrumbPassword">
          마이페이지 &gt; 비밀번호 변경
        </p>
      </div>

      {/* 중앙 폼 영역 */}
      <div className="max-w-2xl mx-auto w-full py-8 px-4 flex-1">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5">
          
          {/* 현재 비밀번호 */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600" data-i18n="currentPassword">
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
            <label className="text-sm font-medium text-gray-600" data-i18n="newPassword">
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
            <label className="text-sm font-medium text-gray-600" data-i18n="newPasswordCheck">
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
          {messageKey && (
            <p
              className={`text-sm text-center ${
                messageKey === "passwordChangeError"
                  ? "text-red-400"
                  : "text-green-500"
              }`}
              data-i18n={messageKey}
            >
              {t(messageKey, getSavedLanguage())}
            </p>
          )}

          {/* 변경 버튼 */}
          <button
            onClick={handleChangePassword}
            disabled={loading}
            className="w-full py-3 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 disabled:opacity-50 transition"
          >
            <span data-i18n={loading ? "changing" : "changePassword"}>
              {loading ? "변경 중..." : "비밀번호 변경"}
            </span>
          </button>

          {/* 뒤로가기 */}
          <button
            onClick={() => router.back()}
            className="w-full py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition"
          >
            <span data-i18n="back">돌아가기</span>
          </button>
        </div>
      </div>

      {/* 💡 푸터를 컴포넌트 내부 하단에 배치 */}
      <Footer />
    </div>
  );
}
