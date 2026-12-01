"use client";

import Link from "next/link";
import { useState } from "react";

export const metadata = {
  title: "Virtual Store — Couple's Corner",
  description: "Shop gifts, profile frames, and boosts",
};

const MOCK_CATEGORIES = ["Gifts", "Profile Frames", "Boosts"];

const MOCK_ITEMS = [
  { id: 1, name: "Animated Frame", price: 50, category: "Profile Frames", icon: "/placeholder-frame.png" },
  { id: 2, name: "Wave Effect", price: 30, category: "Boosts", icon: "/placeholder-boost.png" },
  { id: 3, name: "Heart Gif", price: 75, category: "Gifts", icon: "/placeholder-gift.png" },
  { id: 4, name: "Profile Theme", price: 100, category: "Profile Frames", icon: "/placeholder-theme.png" },
  { id: 5, name: "Voice Boost", price: 40, category: "Boosts", icon: "/placeholder-boost.png" },
  { id: 6, name: "Special Effect", price: 60, category: "Gifts", icon: "/placeholder-gift.png" },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState(MOCK_CATEGORIES[0]);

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
          <h1 className="text-xl font-bold text-white">Shop</h1>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Category tabs */}
        <div className="mb-6 flex gap-2">
          {MOCK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={[
                "rounded-full border border-white/20 px-4 py-2 text-sm text-white/60 hover:border-white/30 transition",
                selectedCategory === cat && "border-white/40 text-white",
              ].join(" ")}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_ITEMS
            .filter((item) => item.category === selectedCategory)
            .map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-white/10 bg-white/5 p-4 hover:border-white/20 transition"
              >
                <img
                  src={item.icon}
                  alt={item.name}
                  className="h-12 w-12 object-contain mx-auto mb-3"
                />
                <h3 className="text-lg font-medium text-white mb-1">{item.name}</h3>
                <p className="text-sm text-white/40">{item.price} coins</p>
                <button
                  className="mt-3 w-full rounded-lg bg-purple-600/20 px-4 py-2 text-sm text-purple-400 hover:bg-purple-600/30 transition focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                >
                  Buy
                </button>
              </div>
            ))}
        </div>
      </main>
    </div>
  );
}