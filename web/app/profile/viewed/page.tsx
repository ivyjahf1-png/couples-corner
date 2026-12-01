import Link from "next/link";

export const metadata = {
  title: "Profile Views — Couple's Corner",
  description: "See who viewed your profile and when",
};

const MOCK_VISITORS = [
  { id: 1, name: "Jordan M.", avatar: "/placeholder-user.jpg", age: 28, location: "New York, NY", timestamp: "2h ago" },
  { id: 2, name: "Alex P.", avatar: "/placeholder-user.jpg", age: 34, location: "London, UK", timestamp: "5h ago" },
  { id: 3, name: "Casey R.", avatar: "/placeholder-user.jpg", age: 22, location: "Toronto, CA", timestamp: "1d ago" },
  { id: 4, name: "Morgan W.", avatar: "/placeholder-user.jpg", age: 42, location: "Sydney, AU", timestamp: "3d ago" },
  { id: 5, name: "Riley K.", avatar: "/placeholder-user.jpg", age: 29, location: "Berlin, DE", timestamp: "1w ago" },
];

export default function ViewedPage() {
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
          <h1 className="text-xl font-bold text-white">Profile Views</h1>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <section className="mb-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-2xl font-bold text-white">Profile Views</h2>
            <div className="flex gap-2">
              <button className="rounded-full border border-white/20 px-3 py-1.5 text-sm text-white/60 hover:border-white/30 transition">
                All Visitors
              </button>
              <button className="rounded-full border border-white/20 px-3 py-1.5 text-sm text-white/60 hover:border-white/30 transition">
                Recent
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          {MOCK_VISITORS.map((visitor) => (
            <div
              key={visitor.id}
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 hover:border-white/20 transition"
            >
              <img
                src={visitor.avatar}
                alt={visitor.name}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-white truncate">{visitor.name}</p>
                <p className="text-sm text-white/60">
                  {visitor.age} · {visitor.location}
                </p>
              </div>
              <div className="flex-1 text-right">
                <p className="text-xs text-white/40">{visitor.timestamp}</p>
                <button
                  className="rounded-full bg-purple-600/20 px-2.5 py-1.5 text-xs text-purple-400 hover:bg-purple-600/30 transition"
                >
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}