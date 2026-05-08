"use client";

import CursorTrail from "../components/CursorTrail";
import SessionPanel from "../components/SessionPanel";
import { useCursorTracking } from "../hooks/useCursorTracking";

export default function Home() {
  const points = useCursorTracking();

  return (
    <main className="relative min-h-screen bg-black text-white flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_70%)]" />

      <CursorTrail points={points} />

      <SessionPanel points={points} />

      <div className="max-w-3xl px-6 text-center z-10">
        <h1 className="text-7xl font-light tracking-tight mb-6">
          Mirror
        </h1>

        <p className="text-xl text-neutral-400 mb-10">
          What does technology think you are?
        </p>

        <button className="border border-neutral-700 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-500">
          Start Reflection Session
        </button>
      </div>
    </main>
  );
}