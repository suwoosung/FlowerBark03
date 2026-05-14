"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hook/useAuth";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState({
    userId: "",
    password: "",
  });

  const [saveId, setSaveId] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
      setError(err.message || "로그인 정보를 확인해주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfaf5] w-full">

      <Header />

      <main className="flex flex-1 items-center justify-center p-10">

        {/* BOX */}
        <section className="flex h-[600px] w-full max-w-[1100px] overflow-hidden bg-white shadow-2xl">

          {/* LEFT */}
          <aside className="flex w-[40%] items-center justify-center border-r bg-[#cfcfcf]">
            <span className="text-2xl font-bold text-gray-700">
              웹사이트 사진
            </span>
          </aside>

          {/* RIGHT */}
          <section className="flex flex-1 flex-col px-16 py-12">

            <h2 className="mb-10 text-4xl font-bold text-black">
              로그인
            </h2>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 flex-1">

              {/* ID */}
              <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                <label className="text-xl font-bold">아이디 :</label>

                <Input
                  name="userId"
                  value={form.userId}
                  onChange={handleChange}
                  placeholder="아이디 입력"
                />
              </div>

              {/* PASSWORD */}
              <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                <label className="text-xl font-bold">비밀번호 :</label>

                <Input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="비밀번호 입력"
                />
              </div>

              {/* ERROR */}
              {error && (
                <p className="text-sm text-red-500">
                  {error}
                </p>
              )}

              {/* BUTTON AREA */}
              <div className="flex items-center gap-4">

                <Button type="submit" disabled={loading}>
                  {loading ? "로그인 중..." : "로그인"}
                </Button>







                

                {/* KAKAO LOGIN */}
                <button
                  type="button"
                  onClick={() => {
                    window.location.href =
                      "http://localhost:8081/api/oauth2/authorization/kakao";
                  }}
                  className="flex h-12 items-center justify-center rounded bg-[#FEE500] font-bold text-black hover:brightness-95"
                >
                  카카오 로그인
                </button>










                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={saveId}
                    onChange={(e) => setSaveId(e.target.checked)}
                    className="h-4 w-4"
                  />
                  로그인 저장
                </label>

              </div>

              {/* LINKS */}
              <div className="flex gap-4 text-sm text-gray-600">

                <button type="button" onClick={() => router.push("/find-id")}>
                  아이디 찾기
                </button>

                <span className="text-gray-300">|</span>

                <button type="button" onClick={() => router.push("/find-password")}>
                  비밀번호 찾기
                </button>

              </div>

              {/* 🔥 SIGNUP BAR (완전 동일 스타일) */}
              <div className="mt-auto flex w-full items-center justify-between bg-[#888888] px-8 py-4 text-white">

                <span className="text-sm">
                  아직 계정이 없다면 회원가입을 진행하세요.
                </span>

                <Button
                  type="button"
                  onClick={() => router.push("/signup")}
                  className="bg-[#2f2f2f] hover:bg-black"
                >
                  회원가입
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