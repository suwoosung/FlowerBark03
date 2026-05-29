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
  type Language,
} from "@/lib/uiTranslations";

type CheckStatus = "idle" | "checking" | "ok" | "fail";

export default function Signup() {
  const router = useRouter();
  const [lang, setLang] = useState<Language>(getSavedLanguage());

  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    passwordConfirm: "",
    phone: "",
    emailId: "",
    emailDomain: "naver.com",
  });

  const [errors, setErrors] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
  });

  // 아이디만 중복확인 버튼 상태
  const [usernameStatus, setUsernameStatus] = useState<CheckStatus>("idle");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handler = () => setLang(getSavedLanguage());
    window.addEventListener(LANGUAGE_CHANGE_EVENT, handler);
    return () => window.removeEventListener(LANGUAGE_CHANGE_EVENT, handler);
  }, []);

  // =========================
  // phone format
  // =========================
  const formatPhone = (v: string) => {
    const n = v.replace(/[^0-9]/g, "");
    if (n.length < 4) return n;
    if (n.length < 8) return n.replace(/(\d{3})(\d+)/, "$1-$2");
    return n.replace(/(\d{3})(\d{4})(\d+)/, "$1-$2-$3");
  };

  // =========================
  // 아이디 중복확인 (버튼 클릭 시만)
  // =========================
  const checkUsername = async () => {
    if (!form.username.trim()) {
      setErrors((p) => ({ ...p, username: "아이디를 입력하세요." }));
      return;
    }

    setUsernameStatus("checking");

    try {
      await clientAxios.get(`/auth/check-username?username=${form.username}`);
      setUsernameStatus("ok");
      setErrors((p) => ({ ...p, username: "" }));
    } catch {
      setUsernameStatus("fail");
      setErrors((p) => ({ ...p, username: "이미 존재하는 아이디입니다." }));
    }
  };

  // =========================
  // handle change — API 호출 없음
  // =========================
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    // 아이디 수정 시 중복확인 초기화
    if (name === "username") {
      setUsernameStatus("idle");
    }

    // 에러 초기화
    if (name === "emailId" || name === "emailDomain") {
      setErrors((p) => ({ ...p, email: "" }));
    } else {
      setErrors((p) => ({ ...p, [name]: "" }));
    }

    setForm((prev) => ({
      ...prev,
      [name]: name === "phone" ? formatPhone(value) : value,
    }));
  };

  // =========================
  // submit — 전화번호/이메일 중복은 서버 409로만 처리
  // =========================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrors({ username: "", phone: "", email: "", password: "" });

    // 아이디 중복확인 강제
    if (usernameStatus !== "ok") {
      setErrors((p) => ({ ...p, username: "아이디 중복확인을 완료해주세요." }));
      return;
    }

    if (form.password !== form.passwordConfirm) {
      setErrors((p) => ({ ...p, password: t("passwordMismatch", lang) }));
      return;
    }

    try {
      setLoading(true);

      const email = `${form.emailId}@${form.emailDomain}`;

      await clientAxios.post("/auth/signup", {
        userId: form.username,
        password: form.password,
        name: form.name,
        phone: form.phone.replace(/-/g, ""),
        email,
      });

      alert(t("signupSuccess", lang));
      router.push("/login");
    } catch (err: any) {
      const field = err.response?.data?.field;
      const status = err.response?.status;

      if (status === 409) {
        if (field === "username") setErrors((p) => ({ ...p, username: t("duplicateUsername", lang) }));
        //if (field === "phone")    setErrors((p) => ({ ...p, phone: t("duplicatePhone", lang) }));
        if (field === "email")    setErrors((p) => ({ ...p, email: t("duplicateEmail", lang) }));
      } else {
        setErrors((p) => ({ ...p, password: t("signupError", lang) }));
      }
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // 아이디 버튼 UI
  // =========================
  const statusText = (s: CheckStatus) => {
    if (s === "checking") return t("checking", lang);
    if (s === "ok")       return "✓ 사용 가능";
    if (s === "fail")     return "✗ 사용 불가";
    return "중복확인";
  };

  const statusStyle = (s: CheckStatus) => {
    const base = "h-12 px-4 text-sm font-bold border transition whitespace-nowrap";
    if (s === "ok")       return `${base} bg-green-50 border-green-500 text-green-700`;
    if (s === "fail")     return `${base} bg-red-50 border-red-500 text-red-700`;
    if (s === "checking") return `${base} bg-gray-50 border-gray-400 text-gray-500`;
    return `${base} bg-white border-gray-400 text-black hover:bg-gray-50`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfaf5] w-full">
      <Header />

      <main className="flex flex-1 items-center justify-center p-10">
        <section className="relative flex h-[720px] w-full max-w-[1100px] flex-col bg-white shadow-2xl px-16 py-12">

          <h2 className="mb-10 text-4xl font-bold">
            {t("signup", lang)}
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">

            {/* NAME */}
            <div className="grid grid-cols-[140px_1fr] items-center gap-4">
              <label>{t("nameLabel", lang)}</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="h-12 border px-4 bg-[#eee]"
              />
            </div>

            {/* ID + 중복확인 버튼 */}
            <div className="grid grid-cols-[140px_1fr] items-start gap-4">
              <label className="h-12 flex items-center">{t("idLabel", lang)}</label>
              <div className="flex flex-col gap-1">
                <div className="flex gap-2">
                  <input
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    className="h-12 flex-1 border px-4 bg-[#eee]"
                  />
                  <button
                    type="button"
                    onClick={checkUsername}
                    disabled={usernameStatus === "checking"}
                    className={statusStyle(usernameStatus)}
                  >
                    {statusText(usernameStatus)}
                  </button>
                </div>
                {errors.username && (
                  <p className="text-red-500 text-sm">{errors.username}</p>
                )}
              </div>
            </div>

            {/* PASSWORD */}
            <div className="grid grid-cols-[140px_1fr] items-center gap-4">
              <label>{t("passwordLabel", lang)}</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="h-12 border px-4 bg-[#eee]"
              />
            </div>

            {/* CONFIRM */}
            <div className="grid grid-cols-[140px_1fr] items-start gap-4">
              <label className="h-12 flex items-center">{t("passwordConfirmLabel", lang)}</label>
              <div className="flex flex-col gap-1">
                <input
                  type="password"
                  name="passwordConfirm"
                  value={form.passwordConfirm}
                  onChange={handleChange}
                  className="h-12 border px-4 bg-[#eee]"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm">{errors.password}</p>
                )}
              </div>
            </div>

            {/* PHONE — 버튼 없음, 서버 409 처리 */}
            <div className="grid grid-cols-[140px_1fr] items-start gap-4">
              <label className="h-12 flex items-center">{t("phoneLabel", lang)}</label>
              <div className="flex flex-col gap-1">
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="010-0000-0000"
                  className="h-12 border px-4 bg-[#eee]"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* EMAIL — 버튼 없음, 서버 409 처리 */}
            <div className="grid grid-cols-[140px_1fr] items-start gap-4">
              <label className="h-12 flex items-center">{t("emailLabel", lang)}</label>
              <div className="flex flex-col gap-1">
                <div className="flex gap-2 items-center">
                  <input
                    name="emailId"
                    value={form.emailId}
                    onChange={handleChange}
                    className="h-12 flex-1 border px-4 bg-[#eee] min-w-0"
                  />
                  <span>@</span>
                  <select
                    name="emailDomain"
                    value={form.emailDomain}
                    onChange={handleChange}
                    className="h-12 border px-2 bg-[#eee]"
                  >
                    <option value="naver.com">naver.com</option>
                    <option value="gmail.com">gmail.com</option>
                    <option value="daum.net">daum.net</option>
                  </select>
                </div>
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email}</p>
                )}
              </div>
            </div>

            {/* BUTTONS */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => router.back()}
                className="h-12 flex-1 border border-gray-400 bg-white text-gray-700 font-bold hover:bg-gray-50 transition"
              >
                {t("cancel", lang)}
              </button>
              <button
                type="submit"
                disabled={loading}
                className="h-12 flex-[2] bg-black text-white font-bold disabled:opacity-50 transition"
              >
                {loading ? t("signingUp", lang) : t("signup", lang)}
              </button>
            </div>

          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
}