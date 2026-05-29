"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

import {
  t,
  getSavedLanguage,
  LANGUAGE_CHANGE_EVENT,
  type Language,
} from "@/lib/uiTranslations";

type ResetMethod = "email" | "sms";

export default function FindPassword() {
  const router = useRouter();

  const [lang, setLang] = useState<Language>(getSavedLanguage());
  const [method, setMethod] = useState<ResetMethod>("email");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const [form, setForm] = useState({
    name: "",
    username: "",
    phone: "",
    email: "",
  });

  // =========================
  // 언어 변경 감지
  // =========================
  useEffect(() => {
    const handler = () => setLang(getSavedLanguage());
    window.addEventListener(LANGUAGE_CHANGE_EVENT, handler);
    return () => window.removeEventListener(LANGUAGE_CHANGE_EVENT, handler);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // =========================
  // 확인 버튼
  // =========================
  const handleSubmit = async () => {
    if (!form.name.trim() || !form.username.trim()) {
      setMessage({ text: t("findIdError", lang), isError: true });
      return;
    }

    if (method === "email" && !form.email.trim()) {
      setMessage({ text: t("emailOrPhoneRequired", lang), isError: true });
      return;
    }

    if (method === "sms" && !form.phone.trim()) {
      setMessage({ text: t("emailOrPhoneRequired", lang), isError: true });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch("/api/auth/find-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          username: form.username,
          email: method === "email" ? form.email : undefined,
          phone: method === "sms" ? form.phone : undefined,
          method,
        }),
      });

      if (!res.ok) {
        setMessage({ text: t("findPasswordError", lang), isError: true });
        return;
      }

      setMessage({ text: t("tempPasswordSent", lang), isError: false });
    } catch {
      setMessage({ text: t("findPasswordError", lang), isError: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5] w-full">
      <Header />

      <main className="flex flex-1 items-center justify-center p-10">
        <section className="relative flex h-[650px] w-full max-w-[1100px] flex-col overflow-hidden bg-white shadow-2xl px-16 py-12">

          {/* TITLE */}
          <h2 className="mb-10 text-4xl font-bold text-black">
            {t("findPasswordTitle", lang)}
          </h2>

          <div className="flex flex-col gap-6">

            {/* 이름 */}
            <div className="grid grid-cols-[160px_1fr] items-center gap-4">
              <label className="text-xl font-bold">{t("name", lang)} :</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="h-12 w-full border border-gray-300 bg-[#eeeeee] px-4"
              />
            </div>

            {/* 아이디 */}
            <div className="grid grid-cols-[160px_1fr] items-center gap-4">
              <label className="text-xl font-bold">{t("idLabel", lang)} :</label>
              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                className="h-12 w-full border border-gray-300 bg-[#eeeeee] px-4"
              />
            </div>

            {/* 재설정 방법 */}
            <div className="grid grid-cols-[160px_1fr] items-center gap-4">
              <label className="text-xl font-bold">{t("resetMethod", lang)} :</label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => { setMethod("email"); setMessage(null); }}
                  className={`px-4 py-2 font-bold border transition-colors ${
                    method === "email"
                      ? "bg-gray-800 text-white border-gray-800"
                      : "bg-white text-gray-700 border-gray-400 hover:bg-gray-100"
                  }`}
                >
                  {t("emailLink", lang)}
                </button>
                <button
                  type="button"
                  onClick={() => { setMethod("sms"); setMessage(null); }}
                  className={`px-4 py-2 font-bold border transition-colors ${
                    method === "sms"
                      ? "bg-gray-800 text-white border-gray-800"
                      : "bg-white text-gray-700 border-gray-400 hover:bg-gray-100"
                  }`}
                >
                  {t("smsAuth", lang)}
                </button>
              </div>
            </div>

            {/* 이메일 — 이메일 링크 선택 시 활성화 */}
            <div className="grid grid-cols-[160px_1fr] items-center gap-4">
              <label className="text-xl font-bold">{t("emailLabel", lang)} :</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                disabled={method !== "email"}
                className={`h-12 w-full border border-gray-300 px-4 transition-colors ${
                  method !== "email" ? "bg-[#eeeeee] cursor-not-allowed" : "bg-white"
                }`}
              />
            </div>

            {/* 전화번호 — 문자 인증 선택 시 활성화 */}
            <div className="grid grid-cols-[160px_1fr] items-center gap-4">
              <label className="text-xl font-bold">{t("phoneLabel", lang)} :</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                disabled={method !== "sms"}
                className={`h-12 w-full border border-gray-300 px-4 transition-colors ${
                  method !== "sms" ? "bg-[#eeeeee] cursor-not-allowed" : "bg-white"
                }`}
              />
            </div>

            {/* 메시지 */}
            {message && (
              <p className={`text-sm text-center ${message.isError ? "text-red-500" : "text-green-500"}`}>
                {message.text}
              </p>
            )}

          </div>

          {/* bottom bar */}
          <div className="absolute bottom-0 left-0 flex w-full items-center justify-center gap-4 bg-[#888888] py-5">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-14 py-2 bg-white font-bold text-gray-700 border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
            >
              {loading ? t("checking", lang) : t("confirm", lang)}
            </button>
            <button
              onClick={() => router.back()}
              className="px-14 py-2 bg-white font-bold text-gray-700 border border-gray-300 hover:bg-gray-100"
            >
              {t("cancel", lang)}
            </button>
          </div>

        </section>
      </main>

      <Footer />
    </div>
  );
}