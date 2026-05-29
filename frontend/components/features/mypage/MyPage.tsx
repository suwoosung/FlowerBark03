"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";

import { useAuth } from "@/hook/useAuth";
import { updateUser } from "@/store/features/auth/authStore";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

import clientAxios from "@/lib/clientAxios";
import { getSavedLanguage, setSavedLanguage, t, LANGUAGE_CHANGE_EVENT } from "@/lib/uiTranslations";

export default function MyPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { user, logout } = useAuth();

  const [nickname, setNickname] = useState(user?.nickname ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState(getSavedLanguage());
  const [messageKey, setMessageKey] = useState<"profileSaved" | "profileSaveError" | "">("");

  // =========================
  // 언어 변경 감지
  // =========================
  useEffect(() => {
    const handleLangChange = () => setLang(getSavedLanguage());
    window.addEventListener(LANGUAGE_CHANGE_EVENT, handleLangChange);
    return () => window.removeEventListener(LANGUAGE_CHANGE_EVENT, handleLangChange);
  }, []);

  // =========================
  // 전화번호 자동 하이픈
  // =========================
  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length < 4) return numbers;
    if (numbers.length < 8) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
  };

  // =========================
  // 프로필 수정 (DB 저장)
  // =========================
  const handleUpdate = async () => {
    if (!nickname.trim()) {
      alert(t("nicknameRequiredAlert", lang));
      return;
    }

    setLoading(true);
    setMessageKey("");

    try {
      const response = await clientAxios.put("/auth/user/profile", {
        nickname,
        phone,
        email,
      });

      const updatedUser = response.data || {};

      dispatch(
        updateUser({
          ...user,
          nickname,
          phone,
          email,
          ...updatedUser,
        })
      );

      setMessageKey("profileSaved");
    } catch (err) {
      console.error(err);
      setMessageKey("profileSaveError");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // 회원 탈퇴
  // =========================
  const handleDeleteAccount = async () => {
    if (!confirm(t("deleteAccountConfirm", lang))) return;

    try {
      await clientAxios.delete("/auth/user");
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

      {/* =========================
          타이틀
      ========================= */}
      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          <span data-i18n="myPageTitle">
            {t("myPageTitle", lang)}
          </span>
        </h1>
        <p className="text-sm text-gray-400 mt-1" data-i18n="breadcrumbMyPage">
          {t("breadcrumbMyPage", lang)}
        </p>
      </div>

      <div className="max-w-2xl mx-auto w-full py-8 px-4 flex-1">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-6">

          {/* =========================
              프로필
          ========================= */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 text-2xl font-bold">
              {(nickname || email)?.[0] ?? "U"}
            </div>
            <div>
              <p className="font-bold text-gray-800 text-lg">
                {nickname || t("defaultUser", lang)}
              </p>
              <p className="text-sm text-gray-400">{email}</p>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* =========================
              닉네임
          ========================= */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              <span data-i18n="nicknameLabel">{t("nicknameLabel", lang)}</span>
            </label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          {/* =========================
              이메일
          ========================= */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              <span data-i18n="emailLabel">{t("emailLabel", lang)}</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-200 text-sm"
              placeholder="email@example.com"
            />
          </div>

          {/* =========================
              전화번호
          ========================= */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              <span data-i18n="phoneLabel">{t("phoneLabel", lang)}</span>
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(formatPhoneNumber(e.target.value))}
              placeholder="010-0000-0000"
              maxLength={13}
              className="px-4 py-3 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          {/* =========================
              메시지
          ========================= */}
          {messageKey && (
            <p className={`text-sm text-center ${
              messageKey === "profileSaveError" ? "text-red-400" : "text-green-500"
            }`}>
              {t(messageKey, lang)}
            </p>
          )}

          {/* =========================
              저장 버튼
          ========================= */}
          <button
            onClick={handleUpdate}
            disabled={loading}
            className="w-full py-3 bg-blue-500 text-white rounded-xl"
          >
            {loading ? t("saving", lang) : t("saveProfile", lang)}
          </button>

          <hr className="border-gray-100" />

          {/* =========================
              하단 메뉴
          ========================= */}
          <div className="flex justify-between">
            <button onClick={() => router.push("/mypage/password")}>
              {t("changePassword", lang)}
            </button>
            <button onClick={handleDeleteAccount} className="text-red-400">
              {t("deleteAccount", lang)}
            </button>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}