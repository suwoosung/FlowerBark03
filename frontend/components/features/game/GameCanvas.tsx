"use client";

export default function GameCanvas() {
  return (
    <div className="h-[calc(100vh-140px)] w-full bg-black">
      <iframe
        title="FlowerBark game"
        src="/unity/final-game/index.html"
        className="h-full w-full border-0"
        allow="fullscreen; gamepad"
      />
    </div>
  );
}
