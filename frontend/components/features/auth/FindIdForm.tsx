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

export default function FindId() {
  const router = useRouter();

  const [lang, setLang] = useState<Language>(getSavedLanguage());

  const [form, setForm] = useState({
    name: "",
    phone: "",
    emailId: "",
    emailDomain: "naver.com",
  });

  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // =========================
  // language sync
  // =========================
  useEffect(() => {
    const handler = () => setLang(getSavedLanguage());

    window.addEventListener(LANGUAGE_CHANGE_EVENT, handler);

    return () =>
      window.removeEventListener(LANGUAGE_CHANGE_EVENT, handler);
  }, []);

  // =========================
  // phone formatter
  // =========================
  const formatPhone = (value: string) => {
    const numbers = value.replace(/[^0-9]/g, "");

    if (numbers.length < 4) return numbers;

    if (numbers.length < 8) {
      return numbers.replace(/(\d{3})(\d+)/, "$1-$2");
    }

    return numbers.replace(
      /(\d{3})(\d{4})(\d+)/,
      "$1-$2-$3"
    );
  };

  // =========================
  // handle input
  // =========================
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "phone"
          ? formatPhone(value)
          : value,
    }));

    setError("");
    setResult(null);
  };

  // =========================
  // validation
  // =========================
  const validateForm = () => {
    if (!form.name.trim()) {
      setError(t("name", lang) + " 입력해주세요.");
      return false;
    }

    if (!form.phone.trim()) {
      setError(t("phone", lang) + " 입력해주세요.");
      return false;
    }

    if (!form.emailId.trim()) {
      setError(t("emailLabel", lang) + " 입력해주세요.");
      return false;
    }

    const email = `${form.emailId}@${form.emailDomain}`;

    const emailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(email)) {
      setError("올바른 이메일 형식이 아닙니다.");
      return false;
    }

    return true;
  };

  // =========================
  // find id
  // =========================
  const handleFindId = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const res = await clientAxios.post(
        "/auth/find-id",
        {
          name: form.name.trim(),
          phone: form.phone.replace(/-/g, ""),
          email: `${form.emailId}@${form.emailDomain}`,
        }
      );

      setResult(res.data.userId);
    } catch (err: any) {
      console.log(err.response?.status);
      console.log(err.response?.data);

      if (err.response?.status === 404) {
        setResult(t("findIdError", lang));
      } else {
        setResult(
          err.response?.data?.message ??
          "서버 오류가 발생했습니다."
        );
      }
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5] w-full">
      <Header />

      <main className="flex flex-1 items-center justify-center p-10">
        <section className="relative flex h-[650px] w-full max-w-[1100px] flex-col overflow-hidden bg-white shadow-2xl px-16 py-12">

          {/* TITLE */}
          <h2 className="mb-10 text-4xl font-bold text-black">
            {t("findIdTitle", lang)}
          </h2>

          {/* FORM */}
          <div className="flex flex-col gap-6">

            {/* NAME */}
            <div className="grid grid-cols-[160px_1fr] items-center gap-4">
              <label className="text-xl font-bold">
                {t("name", lang)} :
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="h-12 w-full border border-gray-300 bg-[#eeeeee] px-4"
              />
            </div>

            {/* PHONE */}
            <div className="grid grid-cols-[160px_1fr] items-center gap-4">
              <label className="text-xl font-bold">
                {t("phone", lang)} :
              </label>

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="010-1234-5678"
                className="h-12 w-full border border-gray-300 bg-[#eeeeee] px-4"
              />
            </div>

            {/* EMAIL */}
            <div className="grid grid-cols-[160px_1fr] items-center gap-4">
              <label className="text-xl font-bold">
                {t("emailLabel", lang)} :
              </label>

              <div className="flex gap-2 w-full">
                <input
                  name="emailId"
                  value={form.emailId}
                  onChange={handleChange}
                  className="h-12 flex-1 border border-gray-300 bg-[#eeeeee] px-4"
                />

                <span className="self-center">@</span>

                <select
                  name="emailDomain"
                  value={form.emailDomain}
                  onChange={handleChange}
                  className="h-12 border border-gray-300 bg-[#eeeeee] px-3"
                >
                  <option value="naver.com">
                    naver.com
                  </option>

                  <option value="gmail.com">
                    gmail.com
                  </option>

                  <option value="daum.net">
                    daum.net
                  </option>
                </select>
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <div className="text-center text-red-500 font-bold">
                {error}
              </div>
            )}

            {/* RESULT */}
            {result && (
              <div className="text-center text-lg font-bold mt-4">
                {t("findIdResult", lang)}{" "}
                <span className="text-blue-600">
                  {result}
                </span>
              </div>
            )}
          </div>

          {/* BOTTOM BUTTONS */}
          <div className="absolute bottom-0 left-0 flex w-full items-center justify-center gap-4 bg-[#888888] py-5">

            <button
              onClick={handleFindId}
              disabled={loading}
              className="px-14 py-2 bg-white font-bold text-gray-700 border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
            >
              {loading
                ? t("translating", lang)
                : t("confirm", lang)}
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