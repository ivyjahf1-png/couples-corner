"use client";

import { useState } from "react";
import Link from "next/link";

export const metadata = {
  title: "Noble Status — Couple's Corner",
  description: "Your noble tier, XP progress, and perks",
};

const MOCK_TIERS = [
  { name: "Baron", level: 1, xp: 0, xpToNext: 1000, color: "purple" },
  { name: "Duke", level: 2, xp: 1500, xpToNext: 1500, color: "purple" },
  { name: "Sovereign", level: 3, xp: 3000, xpToNext: 2000, color: "purple" },
];

const MOCK_PRIVILEGES = [
  "Custom profile glow",
  "Priority discovery",
  "Entry effects",
  "Exclusive emotes",
];

export default function NoblePage() {
  const [currentTierIndex, setCurrentTierIndex] = useState(0);

  const currentTier = MOCK_TIERS[currentTierIndex];
  const nextTier = MOCK_TIERS[currentTierIndex + 1] || { name: "Max", xp: 0, xpToNext: 0 };

  const progressPercent = Math.min(
    (currentTier.xp % currentTier.xpToNext) / currentTier.xpToNext * 100,
    100
  );

  return (
    <div className="min-h-screen bg-[#0f111a] text-white">
      {/* Back button header */}
      <nav className="border-b border-white/10 bg-[#0f111a]/80 px-4 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/profile" className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="L9 5l7 7-7 7" stroke="currentColor" strokeWidth={2} />
            </svg>
            Back to Profile
          </Link>
          <h1 className="text-xl font-bold text-white">Noble Status</h1>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Hero card with tier badge */}
        <section className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="rounded-3xl bg-white/5 p-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-[var(--accent)]"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9.05 4.95a2.95 2.95 0 0 1 2.995 2.995L3.03 15.97a2.95 2.95 0 0 1-2.995-2.995l12.742-12.742A2.95 2.95 0 0 1 17 9.05a2.95 2.95 0 0 1 0 5.9z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">#{currentTier.level} {currentTier.name}</h2>
              <p className="text-white/60">Noble Tier</p>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="w-full bg-white/20 rounded-full h-2.5 mb-4">
            <div
              className={`h-full rounded-full bg-purple-600 transition-all duration-500 ease-out ${progressPercent > 50 ? "bg-pink-500" : ""}`} style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-white/60">
            <span>{currentTier.xp} / {currentTier.xpToNext} XP</span>
            <span>{progressPercent.toFixed(0)}% to next</span>
          </div>

          {/* Tier privileges */}
          <div className="space-y-3">
            {MOCK_PRIVILEGES.map((privilege) => (
              <div
                key={privilege}
                className="flex items-center gap-3 px-3 py-2 rounded-xl border border-white/10 bg-white/5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-purple-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4zM10 8a2 2 0 100-4 2 2 0 000 4zM10 4a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
                <span className="flex-1 text-white/60">{privilege}</span>
              </div>
            ))}
          </div>

          {/* Upgrade CTA */}
          <button
            onClick={() => setCurrentTierIndex((i) => Math.min(i + 1, MOCK_TIERS.length - 1))}
            className="mt-4 w-full rounded-lg bg-purple-600 px-6 py-3 text-sm font-medium text-white hover:bg-purple-500 transition"
          >
            Upgrade Tier {nextTier.name ? `→ ${nextTier.name}` : "Max Level"}
          </button>
        </section>
      </main>
    </div>
  );
}