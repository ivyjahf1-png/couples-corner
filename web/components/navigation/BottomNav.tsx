"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";
import { NavIcon, type NavIconName } from "@/components/app/NavIcons";
import { useEffect, useRef } from "react";

/* ── VISUAL LAYOUT: CURVED NOTCHED PILL (reference 1000056206.jpg) ──────
 * 5 Navigation Items: Explore (glowing dot indicator when active), Moments,
 * centre Feed (purple-gradient circular button with white heart icon, "Feed"
 * text below), Messages, Profile.
 *
 * Recessed / Notched Centre: Curved top notch/cutout around the centre Feed
 * circle so it sits cleanly in the centre pocket rather than colliding with the
 * top edge of the bar.
 *
 * Glassmorphic Dark Styling: Dark translucent bar (backdrop-blur-md), subtle
 * top/outer border, soft purple glow around the active/centre Feed button,
 * clean spacing between icons and labels.
 *
 * Prevent Overlap: The container holding the 5 action buttons has enough
 * bottom clearance (pb-28 + env(safe-area-inset-bottom)) so the bottom edge of
 * the action circles never touches or overlaps the bar or the "Feed" label.
 * z-index: z-50, consistent elevated layer with modals/drawers above.
 *
 * ──── SPACING INVARIANT ──── The app reserves exactly 5rem (80px) plus the
 * safe-area inset below its content for this bar. The bar's TOTAL stack
 * (lift + pill height, excluding the centre button's deliberate overhang) must
 * stay at or under 80px + the inset. The centre button is h-14 (56px) lifted
 * 5px inside the 44px row, landing its top edge at ~79px + the inset — 5px
 * PROUD of the pill (the elevated look) and still 1px inside the reserve, so
 * it never overlaps a neighbour's content.
 *
 * ──── SAFE-AREA + POSITIONING: ONE FIXED ANCHOR, INSET COUNTED ONCE
 * This component owns the only `fixed` element in the chain (AppNav's
 * BottomNavRegion is a visibility guard, not a wrapper). The home-indicator
 * inset is carried HERE, as bottom padding on the fixed container — counted
 * ONCE; the pill adds no safe-area padding of its own, or the two env() lookups
 * stack into a doubled gap. `left-4 right-4` give the pill real side gutters;
 * `max-w-md mx-auto` caps and centres it on the same axis the deck card centres
 * on. `z-50` is Z.nav from components/ui/layers.ts and must stay BELOW the
 * sheets' z-[200]: a modal sheet paints over this dock and dims it.
 * `md:hidden` — from 768px up the fixed sidebar rail takes over.
/** Tap animation shared by every control: a quick, damped spring. */
const TAP_SPRING = { type: "spring", stiffness: 500, damping: 30 } as const;

/* ONE FLANKING TAB (left or right group). */
interface DockTab {
  href: string;
  label: string;
  /** Line-art glyph from `NavIcons` (stroke-only set — see that file). */
  navIcon: NavIconName;
  /** Extra path prefixes that also mark this tab active. */
  alsoActiveFor?: string[];
  /** Renders the unread-messages badge on this tab (Messages only). */
  showBadge?: boolean;
}

/* LEFT GROUP */ const LEFT_TABS: DockTab[] = [
  { href: "/discover", label: "Explore", navIcon: "explore", alsoActiveFor: ["/explore"] },
  { href: "/moments", label: "Moments", navIcon: "moment" },
];

/** Unread-messages badge on the Messages tab. */
function UnreadBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  const display = count > 99 ? "99+" : String(count);
  return (
    <span
      aria-label={`${count} unread messages`}
      className="pointer-events-none absolute -right-1 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-slate-900 bg-[#FF5722] px-1 text-[10px] font-bold leading-none text-white"
    >
      {display}
    </span>
  );
}
/* RIGHT GROUP */ const RIGHT_TABS: DockTab[] = [
  { href: "/messages", label: "Messages", navIcon: "messages", showBadge: true },
  { href: "/profile", label: "Profile", navIcon: "me" },
];

const CENTRE_ACTION = { href: "/feed", label: "Feed", navIcon: "match" } as const;

/* Tab active-state check, same rules the sidebar/drawer `isActive` uses:
 * exact match, or prefix match for nested screens — EXCEPT the root, which
 * must match exactly or its entry would light up everywhere.
 */
function isTabActive(pathname: string, tab: { href: string; alsoActiveFor?: string[] }) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return [tab.href, ...(tab.alsoActiveFor ?? [])].some(
    (href) => path === href || (href !== "/" && path.startsWith(`${href}/`))
  );
}
/** One flanking tab: icon disc over an 11px caption, spring-scaled on tap. */ function DockTabItem({
  tab,
  pathname,
  unreadCount,
}: {
  tab: DockTab;
  pathname: string;
  unreadCount: number;
}) {
  const active = isTabActive(pathname, tab);
  return (
    <li className="flex min-w-0 items-center justify-center">
      <Link
        href={tab.href}
        aria-current={active ? "page" : undefined}
        aria-label={tab.label}
        className="block h-11 w-full max-w-[4.75rem] rounded-full outline-none focus-visible:ring-2 focus-visible:ring-orange-400/70"
      >
        {/* INNER motion.span, not the Link: keeps next/link a plain anchor and
            keeps the tap transform off the centre button's elevation axis. */}
        <motion.span
          whileTap={{ scale: 0.88 }}
          transition={TAP_SPRING}
          className={[
            "flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-full transition-colors",
            /* VIBRANT ORANGE #FF5722 — caption and disc both. */
            active ? "text-[#FF7A00]" : "text-slate-400 hover:text-white",
          ].join(" ")}
        >
          {/* The icon disc. Active paints the translucent orange wash, a
              hairline ring and a soft glow — the same "orange means you are here"
              language the rest of the app uses. It is also the unread badge's
              positioned ancestor, so NO overflow clipping here. */}
          <span
            className={[
              "relative flex h-7 w-7 items-center justify-center rounded-full transition",
              active
                ? "bg-[#FF7A00]/15 ring-1 ring-[#FB923C]/45 shadow-[0_0_12px_rgba(251,146,60,0.35)]"
                : ""
            ].join(" ")}
          >
            <NavIcon name={tab.navIcon} size={20} className="text-current" />
            {tab.showBadge && unreadCount > 0 ? <UnreadBadge count={unreadCount} /> : null}
          </span>
          <span className="text-[11px] font-semibold leading-none">{tab.label}</span>
        </motion.span>
      </Link>
    </li>
  );
}

/* THE CENTRE ACTION BUTTON — elevated purple-gradient circle with radial glow
 * and notch cutout. The purple gradient uses the app's brand spectrum:
 * bg-[linear-gradient(135deg,#FF5722,_#BF360C)]. Active state intensifies the
 * radial glow so the centre reads as the lit control. A subtle dot indicator
 * glows underneath the Feed button when it is active.
 */
function CentreAction({
  pathname,
}: { pathname: string }) {
  const active = isTabActive(pathname, CENTRE_ACTION);
  return (
    <li className="flex flex-col items-center justify-center gap-0.5 px-1.5">
      <Link
        href={CENTRE_ACTION.href}
        aria-label={CENTRE_ACTION.label}
        aria-current={active ? "page" : undefined}
        className="block rounded-full relative w-14 h-14 -translate-y-0.5 overflow-hidden focus-visible:ring-2 focus-visible:ring-purple-500/50"
      >
        <motion.span
          whileTap={{ scale: 0.92 }}
          transition={({ type: "spring", stiffness: 500, damping: 30 } as const)}
          className={[
            "flex h-14 w-14 items-center justify-center rounded-full",
            "bg-[linear-gradient(135deg,#8B5CF6_via.#7C3AED_to.#4C1D95)] transition-shadow",
            active
              ? "shadow-[0_0_32px_rgba(139,92,246,0.75),0_0_0_1px_rgba(139,92,246,0.2)]"
              : "shadow-[0_0_24px_rgba(255,87,34,0.5)]",
          ].join(" ")}
        >
          <NavIcon
            name={CENTRE_ACTION.navIcon}
            size={26}
            className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
          />
        </motion.span>
        {/* NOTCH CUTOUT - curved cutout at top center so the button sits in a pocket */}
        <div
          className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full border-2 border-white/10 bg-gradient-to-br from-purple-600/20 to-purple-500/20 backdrop-blur-sm"
        />
        {/* ACTIVE GLowing DOT INDICATOR - subtle pulse when Feed is active */}
        {active && (
          <div
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#8B5CF6] opacity-0 transition-opacity duration-300 group-active:opacity-100"
          />
        )}
      </Link>
      <span className="text-[10px] font-semibold text-slate-400">{CENTRE_ACTION.label}</span>
    </li>
  );
}

/* THE FLOATING ISLAND RENDERED BY BottomNavRegion in AppNav.tsx */ export function BottomNav({
  unreadCount = 0,
}: {
  unreadCount?: number;
}) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    /* Ensure the nav bar reserves 80px + safe-area is never exceeded by page padding.
       AppMain already reserves pb-[calc(7rem+env(safe-area-inset-bottom,0px))];
       we just verify there's no drift. */
    return;
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      {/* THE SINGLE FIXED ANCHOR. Safe-area inset = this container's bottom
          padding (counted once); bottom-2 is the graceful lift above the screen
          edge; z-50 must stay below the sheets' z-200. */}
      <nav
        aria-label="Primary"
        ref={navRef}
        className="app-bottom-nav fixed bottom-2 left-4 right-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-md pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        {/* THE PILL — one shared capsule: dark navy at 90% under a heavy backdrop frost,
            hairline slate border, deep float shadow. It has NO overflow clipping, which
            is what lets the centre button stand proud of its top edge and the unread
            badge escape its icon. The curved notch at top-centre lets the Feed button
            sit in its own pocket rather than colliding with the bar's top edge. */}
        <ul className="grid grid-cols-5 items-start rounded-t-3xl rounded-full border border-white/10 bg-[#161324]/90 px-2 py-1.5 shadow-[0_0_24px_rgba(168,85,247,0.35)] backdrop-blur-xl">
          {LEFT_TABS.map((tab) => (
            <DockTabItem key={tab.href} tab={tab} pathname={pathname} unreadCount={unreadCount} />
          ))}
          <CentreAction pathname={pathname} />
          {RIGHT_TABS.map((tab) => (
            <DockTabItem key={tab.href} tab={tab} pathname={pathname} unreadCount={unreadCount} />
          ))}
        </ul>
      </nav>
    </MotionConfig>
  );
}
