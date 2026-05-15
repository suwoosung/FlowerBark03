import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import GameResult from "@/components/features/game/GameResult";

interface Props {
  params: Promise<{ sessionId: string }>;
}

export default async function GameResultPage({ params }: Props) {
  const { sessionId } = await params;

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />
      <main className="flex-1">
        <GameResult sessionId={sessionId} />
      </main>
      <Footer />
    </div>
  );
}
