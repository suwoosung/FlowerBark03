import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import GameCanvas from "@/components/features/game/GameCanvas";

export default function GamePlayPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Header />
      <main className="flex-1">
        <GameCanvas />
      </main>
      <Footer />
    </div>
  );
}
