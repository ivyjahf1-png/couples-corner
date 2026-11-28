"use client";

export function MomentCard({ post }: { post: any }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl bg-white/10 p-4">
      <div className="text-white font-semibold">
        {post?.title || "Moment"}
      </div>
      <div className="text-sm text-gray-400">
        {post?.description || "Watch this moment"}
      </div>
    </div>
  );
}