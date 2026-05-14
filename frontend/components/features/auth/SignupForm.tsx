"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

import clientAxios from "@/lib/clientAxios";

export default function Signup() {

  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    passwordConfirm: "",
    emailId: "",
    emailDomain: "naver.com",
  });

  const [error, setError] = useState("");
  const [isCheckingId, setIsCheckingId] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {

    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const checkUsername = () => {

    setIsCheckingId(true);

    setTimeout(() => {
      setIsCheckingId(false);
    }, 1000);
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    setError("");

    // 비밀번호 확인
    if (form.password !== form.passwordConfirm) {

      setError("비밀번호가 일치하지 않습니다.");

      return;
    }

    // 빈값 체크
    if (
      !form.name ||
      !form.username ||
      !form.password ||
      !form.emailId
    ) {

      setError("모든 항목을 입력해주세요.");

      return;
    }

    try {

      setLoading(true);

      // 이메일 조합
      const email =
        `${form.emailId}@${form.emailDomain}`;

      // 백엔드 전송
      const response = await clientAxios.post(
        "/auth/signup",
        {
          userId: form.username,
          password: form.password,
          name: form.name,
          email: email,
        }
      );

      console.log("회원가입 성공", response.data);

      alert("회원가입이 완료되었습니다.");

      router.push("/login");

    } catch (err: any) {

      console.error("회원가입 실패", err);

      if (err.response?.status === 409) {

        setError("이미 존재하는 아이디입니다.");

      } else {

        setError("회원가입 중 오류가 발생했습니다.");
      }

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen flex flex-col bg-[#fdfaf5] w-full">

      <Header />

      <main className="flex flex-1 items-center justify-center p-10">

        {/* BOX */}
        <section className="relative flex h-[600px] w-full max-w-[1100px] flex-col bg-white shadow-2xl px-16 py-12">

          <h2 className="mb-10 text-4xl font-bold">
            회원가입
          </h2>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >

            {/* NAME */}
            <div className="grid grid-cols-[120px_1fr] items-center gap-4">

              <label className="text-xl font-bold">
                이름 :
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="h-12 bg-[#eeeeee] px-4 border border-gray-300"
              />

            </div>

            {/* ID */}
            <div className="grid grid-cols-[120px_1fr] items-center gap-4">

              <label className="text-xl font-bold">
                아이디 :
              </label>

              <div className="flex gap-2">

                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  className="h-12 flex-1 bg-[#eeeeee] px-4 border border-gray-300"
                />

                <button
                  type="button"
                  onClick={checkUsername}
                  disabled={isCheckingId}
                  className="h-12 bg-[#666] px-4 text-white text-sm font-bold hover:bg-black disabled:bg-gray-400"
                >
                  {isCheckingId
                    ? "확인 중.."
                    : "중복 확인"}
                </button>

              </div>

            </div>

            {/* PASSWORD */}
            <div className="grid grid-cols-[120px_1fr] items-center gap-4">

              <label className="text-xl font-bold">
                비밀번호 :
              </label>

              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="h-12 bg-[#eeeeee] px-4 border border-gray-300"
              />

            </div>

            {/* CONFIRM */}
            <div className="grid grid-cols-[120px_1fr] items-center gap-4">

              <label className="text-xl font-bold">
                비밀번호 확인 :
              </label>

              <input
                type="password"
                name="passwordConfirm"
                value={form.passwordConfirm}
                onChange={handleChange}
                className="h-12 bg-[#eeeeee] px-4 border border-gray-300"
              />

            </div>

            {error && (
              <p className="text-sm text-red-500">
                {error}
              </p>
            )}

            {/* EMAIL */}
            <div className="grid grid-cols-[120px_1fr] items-center gap-4">

              <label className="text-xl font-bold">
                이메일 :
              </label>

              <div className="flex items-center gap-2">

                <input
                  name="emailId"
                  value={form.emailId}
                  onChange={handleChange}
                  className="h-12 flex-1 bg-[#eeeeee] px-4 border border-gray-300"
                />

                <span>@</span>

                <select
                  name="emailDomain"
                  value={form.emailDomain}
                  onChange={handleChange}
                  className="h-12 w-[180px] bg-[#eeeeee] px-4 border border-gray-300"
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

                  <option value="direct">
                    직접 입력
                  </option>

                </select>

              </div>

            </div>

          </form>

          {/* BUTTON BAR */}
          <div className="absolute bottom-0 left-0 flex w-full items-center justify-center gap-4 bg-[#888] py-5">

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-[#2f2f2f] px-8 py-2 font-bold text-white hover:bg-black disabled:bg-gray-400"
            >
              {loading
                ? "가입중..."
                : "회원가입"}
            </button>

            <button
              type="button"
              onClick={() => router.push("/login")}
              className="bg-white px-8 py-2 font-bold text-gray-700 border hover:bg-gray-100"
            >
              가입취소
            </button>

          </div>

        </section>

      </main>

      <Footer />

    </div>
  );
}