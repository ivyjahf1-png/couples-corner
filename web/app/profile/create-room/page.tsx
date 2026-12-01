import Link from "next/link";
import { useState } from "react";

export const metadata = {
  title: "Create Room — Couple's Corner",
  description: "Set up a live or audio room",
};

export default function CreateRoomPage() {
  const [roomTitle, setRoomTitle] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("Chill Chat");
  const [isPrivate, setIsPrivate] = useState(false);
  const [pin, setPin] = useState("");
  const [selectedTheme, setSelectedTheme] = useState("Default");

  const TOPICS = ["Chill Chat", "Matchmaking", "Games", "Music"];
  const THEMES = ["Default", "Romantic", "Energetic", "Minimal"];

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
          <h1 className="text-xl font-bold text-white">Create Room</h1>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <form className="space-y-4">
          {/* Room Title */}
          <div>
            <label className="block text-sm font-medium text-white/60 mb-2">
              Room Title
            </label>
            <input
              value={roomTitle}
              onChange={(e) => setRoomTitle(e.target.value)}
              placeholder="Enter room name..."
              className="w-full rounded-lg bg-white/5 border border-white/20 px-3 py-2 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>

          {/* Topic/Category Selector */}
          <div>
            <label className="block text-sm font-medium text-white/60 mb-2">
              Topic / Category
            </label>
            <div className="flex gap-2">
              {TOPICS.map((topic) => (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(topic)}
                  className={[
                    "rounded-lg bg-white/5 px-3 py-1.5 text-sm text-white/60 hover:bg-white/10 transition",
                    selectedTopic === topic && "bg-white/10 text-white",
                  ].join(" ")}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Privacy toggle */}
          <div>
            <label className="flex items-center gap-2 text-sm text-white/60">
              <input
                type="checkbox"
                checked={isPrivate}
                onChange={(e) => setIsPrivate(e.target.checked)}
                className="rounded w-4 h-4 border-2 border-white/20 bg-white/5 focus:ring-2"
              />
              Private room
              {isPrivate && (
                <span className="text-xs text-white/40">4-digit PIN required</span>
              )}
            </label>
          </div>

          {/* Room Theme */}
          <div>
            <label className="block text-sm font-medium text-white/60 mb-2">
              Room Theme
            </label>
            <div className="flex gap-2">
              {THEMES.map((theme) => (
                <button
                  key={theme}
                  onClick={() => setSelectedTheme(theme)}
                  className={[
                    "rounded-lg bg-white/5 px-3 py-1.5 text-sm text-white/60 hover:bg-white/10 transition",
                    selectedTheme === theme && "bg-white/10 text-white",
                  ].join(" ")}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>

          {/* Launch Room CTA */}
          <button
            type="submit"
            className="w-full rounded-lg bg-purple-600 px-6 py-3 text-lg font-bold text-white hover:bg-purple-500 transition shadow-lg shadow-purple-500/25"
          >
            Launch Room
          </button>
        </form>
      </main>
    </div>
  );
}