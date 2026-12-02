"use client";

import { useMemo } from "react";
import { CatalogGame } from "@/lib/game/catalog";

/** Lazy-loaded engine components keyed by game engine name. */
const EngineCache: Record<string, any> = {};

/** Map each engine name to its catalog game entry. */
const EngineMap: Record<string, CatalogGame> = {
  ludo: {
    id: "ludo-superstar",
    title: "Couple's ⭐ Ludo",
    category: "Board",
    badge: "Hot",
    levelRequired: 1,
    thumbnail: "/games/banners/ludo-superstar.jpg",
    banner: "/games/banners/ludo-superstar.jpg",
    iframeUrl: "local:ludo-superstar",
    engine: "ludo" as const,
    accent: "#E11D48",
    emoji: "L",
    tagline: "4-player classic board battle",
  },
  whot: {
    id: "whot-classic",
    title: "Whot! Classic",
    category: "Cards",
    badge: "Hot",
    levelRequired: 1,
    thumbnail: "/games/banners/whot-classic.jpg",
    banner: "/games/banners/whot-classic.jpg",
    iframeUrl: "local:whot-classic",
    engine: "whot" as const,
    accent: "#059669",
    emoji: "W",
    tagline: "Nigeria's favourite card battle",
  },
  slots: {
    id: "fortune-tiger",
    title: "Fortune Tiger",
    category: "Slots",
    badge: "Hot",
    levelRequired: 1,
    thumbnail: "/games/banners/fortune-tiger.jpg",
    banner: "/games/banners/fortune-tiger.jpg",
    iframeUrl: "local:fortune-tiger",
    engine: "slots" as const,
    accent: "#F59E0B",
    emoji: "T",
    tagline: "Spin for golden fortunes",
  },
  mines: {
    id: "mines",
    title: "Mines",
    category: "Arcade",
    badge: "Hot",
    levelRequired: 1,
    thumbnail: "/games/banners/mines.jpg",
    banner: "/games/banners/mines.jpg",
    iframeUrl: "local:mines",
    engine: "mines" as const,
    accent: "#2563EB",
    emoji: "M",
    tagline: "Dodge mines, stack multipliers",
  },
  race: {
    id: "apex-racing",
    title: "Apex Racing 3D",
    category: "Arcade",
    badge: "New",
    levelRequired: 1,
    thumbnail: "/games/banners/apex-racing.jpg",
    banner: "/games/banners/apex-racing.jpg",
    iframeUrl: "local:apex-racing",
    engine: "race" as const,
    accent: "#F43F5E",
    emoji: "R",
    tagline: "High-speed nitro arcade racing",
  },
};

/** Resolve the engine component for a given game id. */
export function useGameEngine(gameId: string) {
  // 1️⃣ Find the catalog game entry
  const catalogGame = Object.values(EngineMap).find((g) => g.id === gameId);
  if (!catalogGame) return null;

  // 2️⃣ Lazily import the engine component
  const engineName = catalogGame.engine;
  if (!EngineCache[engineName]) {
    try {
      // Dynamic import based on engine name
      const module = import(`@/components/game/engines/${engineName}Engine`);
      EngineCache[engineName] = module.then((m) => m.default);
    } catch (e) {
      console.warn(`Engine not found: ${engineName}`, e);
      return null;
    }
  }

  // 3️⃣ Return an object with the game metadata + the lazy component promise
  return {
    game: catalogGame,
    // We return a promise that resolves to the component;
    // the GameDetailPage will show a loading state until it resolves.
    component: EngineCache[engineName] ?? null,
  };
}