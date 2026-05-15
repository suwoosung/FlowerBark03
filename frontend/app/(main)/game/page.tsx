import Link from "next/link";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function GamePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4">
        <section className="max-w-2xl text-center">
          <p className="text-sm font-semibold text-pink-500">Mini Game</p>
          <h1 className="mt-3 text-4xl font-bold text-gray-900">
            FlowerBark 게임
          </h1>
          <p className="mt-4 text-gray-500">
            Unity 게임을 실행하고 결과를 기록하는 공간입니다.
          </p>
          <Link
            href="/game/play"
            className="mt-8 inline-flex rounded bg-gray-900 px-6 py-3 text-sm font-semibold text-white"
          >
            게임 시작
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
