import Link from "next/link";

interface GameResultProps {
  sessionId: string;
}

export default function GameResult({ sessionId }: GameResultProps) {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-140px)] max-w-3xl flex-col items-center justify-center gap-6 px-4 text-center">
      <div>
        <p className="text-sm font-medium text-pink-500">Game Result</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          세션 {sessionId}
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          게임 결과 API가 연결되면 이 화면에서 점수와 리워드를 보여줍니다.
        </p>
      </div>

      <div className="flex gap-3">
        <Link
          href="/game/play"
          className="rounded bg-gray-900 px-5 py-2 text-sm font-semibold text-white"
        >
          다시 하기
        </Link>
        <Link
          href="/game"
          className="rounded border border-gray-300 px-5 py-2 text-sm font-semibold text-gray-700"
        >
          게임 홈
        </Link>
      </div>
    </section>
  );
}
