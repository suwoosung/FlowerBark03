"use client";

import { useRouter } from "next/navigation";

export default function UnauthorizedPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <section className="w-full max-w-md rounded-lg border border-slate-100 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">접근 권한이 없습니다</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          관리자 권한이 필요한 페이지입니다.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            홈으로
          </button>
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            로그인
          </button>
        </div>
      </section>
    </main>
  );
}
