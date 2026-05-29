"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import clientAxios from "@/lib/clientAxios";
import {
  getSavedLanguage,
  t,
  LANGUAGE_CHANGE_EVENT,
} from "@/lib/uiTranslations";

type PasswordMessageKey = "passwordChanged" | "passwordChangeError";

export default function PasswordForm() {
  const router = useRouter();

  const [lang, setLang] = useState(getSavedLanguage());

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordCheck, setNewPasswordCheck] = useState("");

  const [loading, setLoading] = useState(false);
  const [messageKey, setMessageKey] = useState<PasswordMessageKey | "">("");

  // =========================
  // 🔥 realtime 언어 감지
  // =========================
  useEffect(() => {
    const handler = () => {
      setLang(getSavedLanguage());
    };

    window.addEventListener(LANGUAGE_CHANGE_EVENT, handler);

    return () => {
      window.removeEventListener(LANGUAGE_CHANGE_EVENT, handler);
    };
  }, []);

  // =========================
  // 비밀번호 변경
  // =========================
  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !newPasswordCheck) {
      alert(t("passwordAllRequired", lang));
      return;
    }

    if (newPassword !== newPasswordCheck) {
      alert(t("passwordMismatch", lang));
      return;
    }

    if (newPassword.length < 4) {
      alert(t("passwordTooShort", lang));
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
      <Header />

      {/* =========================
          타이틀
      ========================= */}
      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          {t("changePassword", lang)}
        </h1>

        <p className="text-sm text-gray-400 mt-1">
          {t("breadcrumbPassword", lang)}
        </p>
      </div>

      {/* =========================
          폼
      ========================= */}
      <div className="max-w-2xl mx-auto w-full py-8 px-4 flex-1">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5">

          {/* 현재 비밀번호 */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              {t("currentPassword", lang)}
            </label>

            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-200"
            />
          </div>

          {/* 새 비밀번호 */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              {t("newPassword", lang)}
            </label>

            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-200"
            />
          </div>

          {/* 확인 */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              {t("newPasswordCheck", lang)}
            </label>

            <input
              type="password"
              value={newPasswordCheck}
              onChange={(e) => setNewPasswordCheck(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-200"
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
            >
              {t(messageKey, lang)}
            </p>
          )}

          {/* 버튼 */}
          <button
            onClick={handleChangePassword}
            disabled={loading}
            className="w-full py-3 bg-blue-500 text-white rounded-xl"
          >
            {loading ? t("changing", lang) : t("changePassword", lang)}
          </button>

          {/* 뒤로가기 */}
          <button
            onClick={() => router.back()}
            className="w-full py-3 border border-gray-200 rounded-xl"
          >
            {t("back", lang)}
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}