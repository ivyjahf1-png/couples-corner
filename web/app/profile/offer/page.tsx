"use client";

import Link from "next/link";
import { useState } from "react";

const MOCK_DAILY_TASKS = [
  { id: 1, title: "Complete your bio", progress: 100, reward: 20, completed: true },
  { id: 2, title: "Send 3 waves today", progress: 80, reward: 20, completed: false },
  { id: 3, title: "Check in 7 days straight", progress: 0, reward: 50, completed: false },
  { id: 4, title: "Invite a friend", progress: 0, reward: 100, completed: false },
  { id: 5, title: "React to 3 moments", progress: 50, reward: 20, completed: false },
];

const MOCK_STREAK = {
  currentStreak: 4,
  totalDays: 7,
  lastClaimed: "2 days ago",
  coinsThisStreak: 80,
};

export default function OfferPage() {
  const [completedCount, setCompletedCount] = useState(
    MOCK_DAILY_TASKS.filter((t) => t.completed).length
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
          <h1 className="text-xl font-bold text-white">Offers & Rewards</h1>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Daily Check-in Streak */}
        <section className="mb-6 rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold text-white">7-Day Check-in Streak</h2>
            <p className="text-sm text-white/60">
              {MOCK_STREAK.currentStreak}/{MOCK_STREAK.totalDays} days
            </p>
          </div>
          <p className="text-white/60 mb-4">
            Last claimed {MOCK_STREAK.lastClaimed}
          </p>
          <div className="space-y-2">
            {Array.from({ length: MOCK_STREAK.totalDays }, (_, i) => ({
              day: i + 1,
              claimed: i < MOCK_STREAK.currentStreak,
            })).map((day) => (
              <div
                key={day.day}
                className={`flex items-center gap-2 rounded-full h-8 px-2 ${
                  day.claimed
                    ? "bg-purple-600/20 text-purple-400"
                    : "border border-white/20 text-white/60"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full bg-purple-600 ${
                    day.claimed ? "" : "opacity-50"
                  }`}
                ></span>
                <span
                  className={`text-xs ${
                    day.claimed ? "text-purple-400" : "text-white/60"
                  }`}
                >
                  Day {day.day}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-white/60">
            Coins this streak: {MOCK_STREAK.coinsThisStreak}
          </p>
          <button
            className="mt-4 w-full rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-500 transition"
          >
            Claim All Rewards
          </button>
        </section>

        {/* Active Tasks & Promos */}
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Active Tasks</h2>
          <div className="space-y-4">
            {MOCK_DAILY_TASKS.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex-shrink-0 rounded-full h-8 w-8 bg-white/5 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-white/60"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M10 15a5 5 0 100-10 5 5 0 000 10zM10 2a1 1 0 011 1v2a1 1 0 11-2 0V3a1 1 0 011-1zm0 2a1 1 0 011 1v4a1 1 0 11-2 0v-2a1 1 0 011-1z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-white">{task.title}</h3>
                  <p className="text-sm text-white/60 mb-2">
                    {task.progress}% complete
                  </p>
                </div>
                <div className="flex-1">
                  <div className="h-2 rounded-full bg-white/20 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-purple-600 transition-all duration-75 ${task.completed ? "bg-emerald-500" : ""}`} style={{ width: `${task.progress}%` }}
                    ></div>
                  </div>
                  {task.completed ? (
                    <span className="text-xs text-emerald-400">Completed</span>
                  ) : (
                    <button
                      className="text-xs text-purple-400 hover:text-purple-300 transition"
                      onClick={() => setCompletedCount((c) => c + 1)}
                    >
                      Claim
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}