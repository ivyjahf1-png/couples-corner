"use client";

import Link from "next/link";
import { Play, History } from "lucide-react";
import type { MomentView } from "@/lib/moments";

/**
 * Dense, well-decorated 2-column moments explore grid.
 *
 * Each card is a static thumbnail: the video frame is exposed via `poster`
 * (or a supplied `previewUrl`), a gradient overlay sits on top, a short
 * title/tag line is truncated, and a centred play badge floats over it.
 * No inline video playback, no progress or duration bars on the cards.
 * The whole card is the tap target that opens the immersive fullscreen view.
 */
export function MomentExploreGrid({
  moments,
  emptyLabel = "No moments yet",
  emptyBody = "Members who share a video in the Task Center see it here.",
}: {
  moments: MomentView[];
  emptyLabel?: string;
  emptyBody?: string;
}) {
  if (moments.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
        <p className="text-sm text-white/60">{emptyLabel}</p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-2 sm:gap-3">
      {moments.map((moment) => (
        <li key={moment.id} className="group relative">
          <Link
            href={`/moments/view?moment=${moment.id}`}
            aria-label={`Open ${moment.authorName ?? "this member"}'s moment`}
            className="block overflow-hidden rounded-xl bg-[#1F1A32] ring-1 ring-white/10 transition hover:ring-orange-400/50 hover:shadow-lg hover:shadow-orange-950/20"
          >
            <span className="relative block aspect-[4/3] w-full">
              {/* Static thumbnail: prefer previewUrl, else fall back to mediaUrl. */}
              <img
                src={moment.previewUrl ?? moment.mediaUrl}
                alt={moment.content || "Moment thumbnail"}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              {/* Gradient overlay for text legibility. */}
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10" />
              {/* Title / tag text. */}
              <span className="pointer-events-none absolute inset-x-0 bottom-0 p-2.5">
                <p
                  className="truncate text-[11px] font-semibold text-white/90"
                  title={moment.content}
                >
                  {moment.content
                    ? moment.content.slice(0, 60) + (moment.content.length > 60 ? "…" : "")
                    : "Shared moment"}
                </p>
              </span>
              {/* Play icon badge. */}
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/40">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm">
                  <Play className="h-4 w-4 translate-x-px fill-white text-white" />
                </span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}