"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hook/useAuth";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";

import {
  getSavedLanguage,
  setSavedLanguage,
  t,
  LANGUAGE_CHANGE_EVENT,
  type Language,
} from "@/lib/uiTranslations";

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();

  const [lang, setLang] = useState<Language>(getSavedLanguage());

  const [form, setForm] = useState({
    userId: "",
    password: "",
  });

  const [saveId, setSaveId] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const normalizedApiUrl = (() => {
    const rawUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081/api";
    const baseUrl = rawUrl.replace(/\/+$/, "");
    return baseUrl.endsWith("/api") ? baseUrl : `${baseUrl}/api`;
  })();

  // =========================
  // 🔥 realtime language listener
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(form.userId, form.password);

      if (saveId) {
        localStorage.setItem("savedId", form.userId);
      }

      router.push("/");
    } catch (err: any) {
      setError(err.message || t("profileSaveError", lang));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfaf5] w-full">

      <Header />

      <main className="flex flex-1 items-center justify-center p-10">

        <section className="flex h-[600px] w-full max-w-[1100px] overflow-hidden bg-white shadow-2xl">

          {/* LEFT IMAGE */}
          <aside className="flex w-[40%] items-center justify-center border-r overflow-hidden">
            <img
              src="/images/alvan-nee-s2hJIVx2zfY-unsplash.jpg"
              alt={t("siteName", lang)}
              className="w-full h-full object-cover"
            />
          </aside>

          {/* RIGHT FORM */}
          <section className="flex flex-1 flex-col px-16 py-12">

            <h2 className="mb-10 text-4xl font-bold text-black">
              {t("login", lang)}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6 flex-1">

              {/* ID */}
              <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                <label className="text-xl font-bold">
                  {t("login", lang)} ID :
                </label>

                <Input
                  name="userId"
                  value={form.userId}
                  onChange={handleChange}
                  placeholder={t("searchPlaceholder", lang)}
                />
              </div>

              {/* PASSWORD */}
              <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                <label className="text-xl font-bold">
                  {t("passwordAllRequired", lang).includes("비밀번호") ? "비밀번호 :" : "Password :"}
                </label>

                <Input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder={t("passwordAllRequired", lang)}
                />
              </div>

              {/* ERROR */}
              {error && (
                <p className="text-sm text-red-500">
                  {error}
                </p>
              )}

              {/* BUTTON AREA */}
              <div className="flex flex-col gap-4">

                {/* LOGIN + SAVE ID */}
                <div className="flex items-center gap-4">

                  <Button type="submit" disabled={loading}>
                    {loading ? t("changing", lang) : t("login", lang)}
                  </Button>

                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={saveId}
                      onChange={(e) => setSaveId(e.target.checked)}
                      className="h-4 w-4"
                    />
                    {lang === "KR" ? "로그인 저장" : "ID save"}
                  </label>

                </div>

                {/* KAKAO LOGIN */}
                <button
                  type="button"
                  onClick={() => {
                    window.location.href =
                      `${normalizedApiUrl}/oauth2/authorization/kakao`;
                  }}
                  className="flex h-12 w-full items-center justify-center rounded bg-[#FEE500] font-bold text-black hover:brightness-95"
                >
                  {lang === "KR" ? "카카오 로그인" : "Kakao Login"}
                </button>

              </div>

              {/* LINKS */}
              <div className="flex gap-4 text-sm text-gray-600">

                <button type="button" onClick={() => router.push("/find-id")}>
                  {lang === "KR" ? "아이디 찾기" : "Find ID"}
                </button>

                <span className="text-gray-300">|</span>

                <button type="button" onClick={() => router.push("/find-password")}>
                  {lang === "KR" ? "비밀번호 찾기" : "Find Password"}
                </button>

              </div>

              {/* SIGNUP BAR */}
              <div className="mt-auto flex w-full items-center justify-between bg-[#888888] px-8 py-4 text-white">

                <span className="text-sm">
                  {lang === "KR"
                    ? "아직 계정이 없다면 회원가입을 진행하세요."
                    : "No account? Sign up now."}
                </span>

                <Button
                  type="button"
                  onClick={() => router.push("/signup")}
                  className="bg-[#2f2f2f] hover:bg-black"
                >
                  {t("signup" as any, lang)}
                </Button>

              </div>

            </form>

          </section>

        </section>

      </main>

      <Footer />

    </div>
  );
}