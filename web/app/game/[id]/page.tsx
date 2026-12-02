"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { X, Coins } from "lucide-react";

import { useGameWallet } from "@/components/game/useGameWallet";
import { useGameEngine } from "@/components/game/engines/EngineFactory";

export default function GameDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const gameId = params.id || "";
  const { balance } = useGameWallet();
  const Engine = useGameEngine(gameId);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!gameId) {
      router.push("/games");
      return;
    }

    setIsLoaded(false);
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, [gameId, router]);

  if (!gameId) {
    return null;
  }

  return (
    <main className="relative min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      {/* ── TOP CHROME ─────────────────────────────────────────────── */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-slate-950/80 px-4 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <Link
            href="/games"
            aria-label="Back to Game Centre"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-slate-950/40 text-slate-300 transition hover:bg-slate-900/50"
          >
            <X className="h-4 w-4" />
          </Link>
          <div className="flex-col">
            <span className="text-xs font-black tracking-widest text-slate-400">
              {Engine ? Engine.game.title : "Game"}
            </span>
            <span className="text-[9px] font-bold text-slate-500">
              {Engine ? Engine.game.tagline : ""}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Coins className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-xs font-black text-amber-300">
            {balance?.toLocaleString() ?? "0"}
          </span>
        </div>
      </div>

      {/* ── GAME CONTAINER ─────────────────────────────────────────── */}
      <div className="mx-auto max-w-full px-4 pb-8">
        {Engine ? (
          <div
            className={`min-h-[400px] ${isLoaded ? "" : "flex items-center justify-center text-white"}`}
          >
            {isLoaded ? (
              (() => {
                const GameComponent = Engine.component;
                return (
                  <GameComponent
                    game={Engine.game}
                    onReset={() => setIsLoaded(false)}
                  />
                );
              })()
            ) : (
              <div className="flex min-h-[400px] items-center justify-center text-white">
                <span className="text-sm text-slate-400">Loading game...</span>
              </div>
            )}
          </div>
        ) : (
          <div className="flex min-h-[400px] flex-col items-center justify-center text-white">
            <span className="text-xl">Game not found</span>
            <p className="mt-2 text-slate-400">
              The game {gameId} could not be loaded.
            </p>
            <button
              onClick={() => window.history.back()}
              className="mt-3 inline-block rounded bg-slate-800 px-4 py-2 text-sm text-white transition hover:bg-slate-700"
            >
              Back to Game Centre
            </button>
          </div>
        )}
      </div>
    </main>
  );
}