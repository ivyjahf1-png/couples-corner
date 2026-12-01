import Link from "next/link";
import { Avatar } from "@/components/app/Avatar";
import { CopyIdButton } from "@/components/profile/CopyIdButton";
import { ProfileIcon, type ProfileIconName } from "@/components/profile/ProfileIcon";

/**
 * THE PROFILE SCREEN ("Me").
 *
 * Ã¢â€â‚¬Ã¢â€â‚¬ THE LAYOUT RULE THIS FILE EXISTS TO ENFORCE Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
 * There are exactly FOUR surfaces on this screen, and the space between them is
 * owned by ONE `gap` on the root column. Nothing nests a second `gap` around a
 * section, and no section carries its own outer margin.
 *
 * The previous version wrapped every section in its own `rounded-2xl bg-white`
 * card and separated them with a stack of one-off margins. The result was a
 * column of floating islands: separate rounded rectangles with their own
 * shadows, none reading as part of the same surface, and vertical rhythm that
 * changed from section to section. A profile is ONE document about ONE person;
 * it should read as one, and the reference design groups it that way.
 *
 *   SURFACE 1  identity + stats        profile row and stat bar share ONE card,
 *                                      split by a hairline, not by a gap
 *   SURFACE 2  wallet + VIP            two tiles side by side, equal height
 *   SURFACE 3  friend banner          full width across the content column
 *   SURFACE 4  games + actions + rows  ONE card, three bands, hairline-separated
 *
 * Inside a surface, bands are separated by `border-t` and `divide-y`, never by
 * margin. That is what makes them read as sections of one object rather than as
 * adjacent boxes.
 *
 * A Server Component: it renders what it is given and fetches nothing. Icons are
 * referenced BY NAME through `ProfileIcon` (a `"use client"` module) because
 * `lucide-react` calls `createContext` at module scope, which does not exist in
 * the RSC module graph. See that file.
 *
 * BOTTOM NAVIGATION IS NOT IN HERE. The app shell renders a fixed tab bar
 * (`BottomNavRegion`) and `AppMain` carries the matching padding. A second bar
 * inside the scroll region would draw a duplicate above the real one.
 */

/**
 * The menu rows that close the card: Badge Ã‚Â· Certification Ã‚Â· Customer service Ã‚Â·
 * User feedback Ã‚Â· Settings.
 *
 * ONE SHAPE FOR ALL FIVE, and every row goes through the same JSX (see the
 * `MENU_ROWS.map` below). Five hand-copied blocks is how a list like this drifts:
 * one row ends up with `py-3.5` instead of `py-3`, another loses its `shrink-0`
 * and shoves the chevron off the card, a third quietly drops its `href`. Driving
 * them from one array makes that class of bug impossible to write.
 *
 * `status` is OPTIONAL and renders nothing when absent. Certification is the only
 * row that has one ("Uncertified") Ã¢â‚¬â€ it is the only row whose value is a state
 * the member can act on, so it is the only one where the answer belongs beside
 * the chevron rather than one tap away.
 *
 * `statusTone` exists so the red is DECLARED rather than hardcoded per row. There
 * is no certification-granted state in this schema yet, so only "warn" is used;
 * the indirection is what lets a green "Certified" land later without touching
 * this component's JSX.
 */
interface MenuRow {
  label: string;
  /** Every href is a real route in `app/(app)/**`. */
  href: string;
  icon: ProfileIconName;
  /** Short status shown right-aligned before the chevron. */
  status?: string;
  /** Colour intent for `status`. */
  statusTone?: "warn" | "ok";
}

/* A status tone that reads as a LABEL, not an alarm: the old `text-rose-600` is
   a mid-red that disappears against the dark purple card. */
const STATUS_TONE_CLASS: Record<NonNullable<MenuRow["statusTone"]>, string> = {
  warn: "text-[#FFA040]",
  ok: "text-emerald-400",
};

const MENU_ROWS: MenuRow[] = [
  /* Achievements/badges. `/badge` is the profileâ€™s own badge manager:
     the equipped frame, the badge slots and the owned-badge tray in one
     place. `/aristocracy` stays the rank ladder, so the two concepts no
     longer share a single destination. */
  { label: "Badge", href: "/badge", icon: "badge" },
  /* Certification. The status is hardcoded because there is no certification
     column in `profiles` to read yet: claiming a state the database cannot
     support would be a lie. When a real column lands, this becomes a prop on
     `ProfileScreenData` exactly like `vipTier`. */
  {
    label: "Certification",
    href: "/aristocracy",
    icon: "certification",
    status: "Uncertified",
    statusTone: "warn",
  },
  /* `/support` is the dedicated customer-service chat screen â€” a real,
     routed destination, replacing the mailto: fallback this row used to
     carry. */
  { label: "Customer service", href: "/support", icon: "support" },
  /* `/feedback` is a real screen in this app. */
  { label: "User feedback", href: "/feedback", icon: "feedback" },
  { label: "Settings", href: "/settings", icon: "settings" },
];

/** One column of the stats bar. */
export interface ProfileStat {
  label: string;
  value: number;
  /** Optional destination; a stat with no list screen is not a link. */
  href?: string | null;
  /** Renders the red unread dot beside the value. */
  notify?: boolean;
}

/** Everything the screen renders. Assembled on the server by the page. */
export interface ProfileScreenData {
  /** Stable member id, used for navigation and as the internal fallback ID. */
  uid: string;
  /**
   * The member's PERMANENT public code â€” two digits + four letters, e.g.
   * `21ATZE` (migration 032/042). This is the ID shown on the header and the
   * code carried by the invite link.
   *
   * It is NOT the Supabase UUID. The UUID is an internal key: it is long, it
   * leaks nothing useful, and nothing in the referral funnel accepts it â€”
   * `resolveUserCode` matches strictly against `^\d{2}[A-Z]{4}$`. Displaying the
   * code instead is therefore both cleaner AND the only value a member can
   * actually share. Null when the database has not minted one yet, in which
   * case the header falls back to a short slice of `uid` so it is never blank.
   */
  userCode?: string | null;
  name: string;
  /** Resolved avatar URL, or null to fall back to initials. */
  avatarUrl: string | null;
  /** Friends / Following / Followers / Visitors, in that order. */
  stats: ProfileStat[];
  /**
   * Coin balance. This page was the ONLY reader of `getGameWallet` in the whole
   * app, so dropping the call would make a member's balance invisible on every
   * surface. It now drives the yellow wallet tile.
   */
  coinBalance: number;
  /** Subscription tier, e.g. "free" | "vip1" | "vip2". Drives the VIP tile. */
  vipTier: string;
  /**
   * Friend relationship with the account being viewed, e.g. "No Relation".
   * Rendered verbatim; this product has no mutual-friend state to derive.
   */
  relation: string;

}

/** "vip2" Ã¢â€ â€™ "VIP2"; "free" Ã¢â€ â€™ null so the VIP tile can show its empty state. */
function vipLabel(tier: string): string | null {
  const match = /^vip\s*(\d+)$/i.exec(tier.trim());
  return match ? `VIP${match[1]}` : null;
}

/**
 * The shared surface: one radius, one shadow, one background.
 *
 * Declared once and reused by every surface. The previous version repeated the
 * same long class string on each section, which is exactly how two of them drifted
 * apart and started reading as different surfaces. `overflow-hidden` is part of the
 * token rather than an afterthought: it is what lets a hairline `border-t` between
 * two bands stay a straight edge instead of poking out past the radius.
 */
/**
 * THE SHARED SURFACE Ã¢â‚¬â€ one radius, one fill, one border, one shadow.
 *
 * DARK PURPLE GLASS over the navy-to-plum canvas ramp, with a hairline at
 * white/[0.08] and a shadow that is nearly black. A solid bg-white here is what
 * an earlier build used, and against a dark page it produced five white
 * rectangles with hard edges - the exact "generic white card" the brand rules
 * forbid.
 *
 * WHY THE FILL IS A TRANSLUCENT DEEP PURPLE, NOT 4% WHITE. The old value was
 * `bg-white/[0.04]`, which lifts any backdrop uniformly and therefore reads as a
 * grey wash rather than as glass â€” on a canvas that is itself a navy-to-plum
 * gradient it desaturated the whole screen. `bg-[#2A2438]/55` is the brand purple
 * at 55% alpha, so the gradient STILL SHOWS THROUGH the card while the card keeps
 * its own hue. That is what glassmorphism actually means: not "lighter", but
 * "tinted and see-through".
 *
 * 55% rather than something heavier or lighter, because the card has to sit over
 * the ramp's own transition: too transparent and the identity card disappears
 * against the deep top, too opaque and the whole screen flattens into one tone.
 *
 * THE BORDER CARRIES THE SEPARATION when the fill alone is too subtle, which is
 * why `border-white/[0.08]` is not omitted â€” and 0.08 rather than the old
 * 0.10, which on a purple fill read as a visible outline rather than a hairline.
 *
 * `overflow-hidden` stays part of the token: it is what lets a hairline `border-t`
 * between two bands stay a straight edge instead of poking out past the radius.
 */
const SURFACE =
  "overflow-hidden rounded-2xl border border-white/[0.08] bg-[#2A2438]/55 shadow-[0_1px_2px_rgba(0,0,0,0.45),0_10px_30px_-14px_rgba(0,0,0,0.75)]";

/**
 * Focus ring on the brand orange.
 *
 * ORANGE rather than amber-yellow: `#FF7A00` against `#0F0C1B` is ~7.4:1, while
 * `#fbbf24` sits at ~11:1 but is the same hue as the gold wallet tile and so
 * stopped reading as "you are focused here" the moment that tile was on screen.
 * `ring-offset` in the canvas colour keeps the ring visible against a dark card
 * instead of merging into it.
 */
const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0C1B]";

/**
 * THE BRAND ORANGE Ã¢â‚¬â€ the app's single accent, and the only colour on this screen
 * that is allowed to be saturated.
 *
 * `#FF7A00` rather than the Tailwind `amber-*` ramp this screen used to be built
 * from. Amber and orange are close enough to look like one system until they sit
 * side by side, at which point the coin tile, the VIP tile, the quick-action
 * tiles and the focus ring read as four unrelated decisions. One hue, declared
 * once, is what makes them read as an accent.
 *
 * `#FF7A00` on the `#0F0C1B` canvas is ~7.4:1, comfortably past WCAG AA for large
 * text and UI boundaries; the near-black `#0F0C1B` glyphs ON the orange clear it
 * far more strongly, which is why the tiles keep dark text rather than going
 * white-on-orange (that pairing is only ~2.6:1 and fails).
 *
 * `#C2410C` is the gradient's deep stop Ã¢â‚¬â€ the same value as `--brand-800`, so the
 * ramp terminates on a colour the app already ships rather than an invented one.
 */
const ORANGE = "#FF7A00";
const ORANGE_DEEP = "#C2410C";
/**
 * One feature-grid tile.
 */
interface FeatureTile {
  label: string;
  icon: ProfileIconName;
}

/**
 * THE MENU-ROW / FEATURE-TILE ICON CHIP.
 *
 * One token, so the chips down the whole card cannot drift apart.
 */
const ICON_CHIP =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.08] text-white";

/**
 * The 8 feature-grid tiles: Wallet, Viewed, VIP, Shop, Offer, Mine, Create room, Noble.
 * Every href is a real route in `app/(app)/**`.
 */
const FEATURES: FeatureTile[] = [
  { label: "Viewed", icon: "eye" },
  { label: "Shop", icon: "store" },
  { label: "Offer", icon: "bag" },
  { label: "Create room", icon: "gamepad" },
  { label: "Noble", icon: "diamond" },
];

/**
 * Header bar pinned above the scroll region.
 *
 * Rendered into `PageLock`'s `head` slot so it stays fixed while the body
 * scrolls. `MobileBackHeader` returns null on `/profile`, so this is the screen's
 * only header rather than a second one stacked under a global bar.
 */
export function ProfileHeader({ name }: { name: string }) {
  void name;
  return (
    <div className="relative flex h-14 items-center justify-between border-b border-white/10 bg-[#0F0C1B]/80 backdrop-blur-md px-3">
      {/* Back button â€” returns to the previous tab/screen. */}
      <Link
        href="/"
        aria-label="Back"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#A09AB0] transition hover:bg-white/10 hover:text-white"
      >
        <ProfileIcon name="chevron-right" className="h-5 w-5 rotate-180" />
      </Link>

      {/* Fixed title "Profile" â€” never the personal username. */}
      <h1 className="pointer-events-none absolute left-1/2 top-1/2 max-w-[55%] -translate-x-1/2 -translate-y-1/2 truncate text-center text-base font-bold text-white">Profile</h1>

      {/* Right-hand actions: scan + settings. */}
      <div className="flex h-9 w-9 shrink-0 items-center justify-center gap-1">
        <button
          type="button"
          aria-label="Scan"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#A09AB0] transition hover:bg-white/10 hover:text-white"
        >
          <ProfileIcon name="eye" className="h-5 w-5" />
        </button>
        <Link
          href="/settings"
          aria-label="Settings"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#A09AB0] transition hover:bg-white/10 hover:text-white"
        >
          <ProfileIcon name="settings" className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}
export function ProfileScreen({ data }: { data: ProfileScreenData }) {
  const vip = vipLabel(data.vipTier);

  /* THE SIX-CHARACTER DISPLAY ID.
     Prefers the permanent public code; falls back to a short, human-readable
     slice of the UUID for the rare account whose code has not been minted yet.
     The hyphens are stripped first so the fallback reads as an identifier
     rather than as a truncated GUID. */
  const shortId = (data.userCode ?? data.uid.replace(/-/g, "")).slice(0, 6).toUpperCase();

  return (
    /* THE ONLY GAP ON THIS SCREEN. Every vertical rhythm decision is made here;
       no descendant adds an outer margin of its own. */
    <div className="flex flex-col gap-3 pb-2">

      {/* ================================================================ *
       * SURFACE 1 Ã¢â‚¬â€ identity and stats, ONE card.
       *
       * The profile row and the stat bar are separated by `border-t`, NOT by a
       * gap. That single change is what stops them reading as two boxes: they
       * share one radius, one shadow and one background, so the eye reads one
       * panel with a rule inside it.
       * ================================================================ */}
      <section aria-label="Profile" className={SURFACE}>
        <div className="flex items-center gap-3 px-4 py-4">
          <Link
            href="/profile/edit"
            aria-label="Edit profile"
            className={`shrink-0 rounded-full transition hover:opacity-80 ${FOCUS}`}
          >
            <Avatar name={data.name} src={data.avatarUrl} size="lg" />
          </Link>

          <div className="min-w-0 flex-1">
            {/* THE NAME WRAPS TO TWO LINES RATHER THAN TRUNCATING. `truncate`
                produced "Greg Willia..." on a narrow phone, which looks like a
                rendering bug rather than a deliberate abbreviation Ã¢â‚¬â€ and a member
                cannot recognise a cut-off name on a profile whose entire purpose is
                showing who they are talking to.

                `min-w-0` is what makes wrapping possible at all: without it a flex
                item refuses to shrink below its content width and the line overflows
                instead. `break-words` is the pathological guard for a single
                unbroken handle. The badges beside it are `shrink-0`, so they hold
                their size and the name absorbs the squeeze. */}
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
              <p className="line-clamp-2 min-w-0 break-words text-lg font-bold leading-tight text-white">
                {data.name}
              </p>
              {/* A null tier renders nothing rather than a "VIP0" pill Ã¢â‚¬â€ "VIP0"
                  would read as a rank the member had earned. */}
              {vip ? (
                <span
                className="shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold text-white"
                style={{ backgroundImage: `linear-gradient(135deg, ${ORANGE} 0%, ${ORANGE_DEEP} 100%)` }}
              >
                  {vip}
                </span>
              ) : null}
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white shadow-[0_0_0_3px_rgba(16,185,129,0.4)]">
                <span className="sr-only">Active</span>
              </span>
              <span className="text-xs font-medium text-[#A09AB0]">Active</span>
            </div>
            {/* THE SHARED PUBLIC ID, six characters, not the raw UUID. It is the
                value the member reads out to a friend to be found by, and it is
                the same code the invite link below carries â€” so what is copied
                here and what is shared there can never disagree. */}
            <CopyIdButton value={shortId} />
          </div>

          <Link
            href="/profile/edit"
            aria-label="View and edit profile"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#A09AB0] transition hover:bg-white/10 hover:text-white ${FOCUS}`}
          >
            <ProfileIcon name="chevron-right" className="h-5 w-5" />
          </Link>
        </div>

        {/* `divide-x` gives each stat a hairline without a wrapper per cell, so
            the four columns stay ONE grid rather than four floating items. */}
        <div className="grid grid-cols-4 divide-x divide-white/[0.08] border-t border-white/[0.08]">
          {data.stats.map((stat, idx) => {
            const body = (
              <>
                <span className="flex items-center gap-1">
                  <span className="text-base font-bold tabular-nums text-white">
                    {stat.value}
                  </span>
                  {/* `aria-hidden`: the value above is already announced, so the
                      dot is a peripheral cue and a node would just repeat it. */}
                  {stat.notify ? (
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-red-500" />
                  ) : null}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[#A09AB0]">
                  {["Following", "Followers", "Views", "My Moments"][idx] ?? stat.label}
                </span>
              </>
            );

            return stat.href ? (
              <Link
                key={stat.label}
                href={stat.href}
                aria-label={`${stat.value} ${stat.label}`}
                className={`flex flex-col items-center gap-0.5 py-3 transition hover:bg-white/[0.06] ${FOCUS}`}
              >
                {body}
              </Link>
            ) : (
              /* Friends and Followers have no dedicated list screen in this app. A
                 non-interactive cell is deliberate Ã¢â‚¬â€ `href="#"` would look
                 tappable and do nothing. */
              <div
                key={stat.label}
                className="flex flex-col items-center gap-0.5 px-0.5 py-3"
              >
                {body}
              </div>
            );
          })}
        </div>
      </section>
{/* ================================================================ *
       * SURFACE 2 Ã¢â‚¬â€ wallet and VIP, flush side by side.
       *
       * Equal height comes from BOTH tiles carrying the same `h-[88px]`, not
       * from `items-stretch` (which would stretch content inside them and leave
       * the shorter one's artwork misaligned). The 8px gutter is the only
       * separation, so they read as a pair rather than two cards.
       * ================================================================ */}
      <div className="grid grid-cols-1 gap-3">
        {/* Coin balance. GLASS like every other surface, with the brand orange
            reserved for the coin DISC alone â€” so the balance reads as white
            primary type with an accent beside it, and the page gradient still
            shows through the tile.

            `hover:bg-[#332B45]/65` rather than `brightness`: the fill is
            translucent, and `brightness` would brighten the gradient behind it
            too, which flickered against the ramp as it scrolled. */}
        <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#2A2438]/55 shadow-[0_1px_2px_rgba(0,0,0,0.45),0_10px_30px_-14px_rgba(0,0,0,0.75)]">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-orange-400">
                <ProfileIcon name="wallet" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-white">My Wallet</p>
                <p className="text-[11px] text-[#A09AB0]">Coin balance</p>
              </div>
            </div>
            <span className="text-2xl font-bold tabular-nums leading-none text-white">
              {data.coinBalance.toLocaleString("en-US")}
            </span>
            <ProfileIcon name="chevron-right" className="h-5 w-5 text-[#A09AB0] transition hover:text-white" />
          </div>
        </section>

        {/* VIP tier. The same GLASS as the coin tile rather than a second solid
            orange block: two saturated fills side by side is what made this pair
            read as two loud buttons rather than one wallet strip. The accent is
            now a low-alpha wash and the tier name is white, so the tile stays
            legible and the gradient still shows through. The gem bleeds off the
            right edge; `overflow-hidden` is what clips it, so it reads as part of
            the artwork rather than a floating icon.

            The gem is white at 85% rather than the pale gold it was: a warm
            highlight ON the purple glass would have been too close to the card's
            own hue and disappeared. White separates by hue, not just lightness. */}
        <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#2A2438]/55 shadow-[0_1px_2px_rgba(0,0,0,0.45),0_10px_30px_-14px_rgba(0,0,0,0.75)]">
          <div className="flex items-center gap-3 px-4 py-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8B5CF6]/20 text-[#8B5CF6]">
              <ProfileIcon name="shield" className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-white">Join a Tribe</p>
              <p className="mt-0.5 text-[11px] text-[#A09AB0]">Connect with like-minded couples and grow together</p>
            </div>
            <button
              type="button"
              aria-label="Go to Tribe"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8B5CF6] px-3.5 text-sm font-bold text-white transition hover:bg-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              Go
            </button>
          </div>
        </section>

      </div>


       {/* ================================================================ *
       * SURFACE 4 Ã¢â‚¬â€ games, quick actions and the two list rows, ONE card.
       *
       * This is where the "lonely boxes" were worst: six separately-bordered
       * cards in a column, each with its own radius and shadow, reading as
       * unrelated fragments. They are now three BANDS of a single surface:
       *
       *     band 1  Recommended Games
       *     Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ hairline Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
       *     band 2  Tasks Ã‚Â· Income Ã‚Â· Store Ã‚Â· Aristocracy
       *     Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ hairline Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
       *     band 3  Bag Ã‚Â· Level
       *
       * `border-t` on bands 2 and 3, `divide-y` inside band 3. No margins
       * between them anywhere.
       * ================================================================ */}
      <section aria-label="Features" className={SURFACE}>
        {/* Band 1 â€” Recommended Games. A 4-up grid of the first four catalog
            entries (see GAMES above), not a scroll rail: four tiles fill one
            row exactly, so a rail would clip the fourth and imply content that
            does not exist. Each tile is a real `<Link>` into the Arcade runner
            at `/games/<id>` â€” the same catalog-driven flow the Game Center uses â€”
            so the row maps directly off `data/games.json` and follows it when the
            catalog changes. */}
        <div className="px-4 pb-4 pt-4">
          <h2 className="text-base font-bold text-white">Features</h2>

          {/* `min-w-0` ON THE LIST ITEM IS THE FIX FOR THE CLIPPED RIGHT EDGE.

              A grid item defaults to `min-width: auto`, which means it refuses to
              shrink below its content's width. One long game title therefore widened
              its whole track, and because the grid is `1fr` x 3 the extra width was
              pushed out of the right edge and the last tile was cut off - the row
              looked broken rather than scrolled.

              `min-w-0` lets the track shrink to its `1fr` share, the title's
              `line-clamp-1` ellipsizes inside it, and all tiles stay on screen.
              It is a containment fix, not a layout change: the 3-up grid is kept
              deliberately, because with exactly three titles a scroll rail would
              clip the last AND imply content that does not exist. */}
          <ul className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 gap-4 my-3">
            <li className=\"md:col-span-2\">
              <Link
                href={`/#feature-viewed`}
                aria-label="Viewed"
                className={`relative flex flex-col items-center gap-2 rounded-xl border bg-white/[0.05] backdrop-blur-md border-white/[0.08] bg-[#2A2438]/55 p-4 text-center transition hover:bg-white/[0.06] focus-visible:outline-none focus-visible-ring-2 focus-visible-ring-2 focus-visible-ring-[38bdf8]/40 ${FOCUS}`}>\n                <span className=\"flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/[0.05] bg-white/[0.05] drop-shadow-lg\">\n                  <ProfileIcon name=\"eye\" className=\"h-6 w-6 text-[38bf8]\" />\n                </span>\n                <span className=\"text-xs font-medium text-white leading-none\">Viewed</span>\n              </Link>\n            </li>\n            <li>\n              <Link\n                href={`/#feature-shop`}\n                aria-label=\"Shop\"\n                className={`relative flex flex-col items-center gap-2 rounded-xl border bg-white/[0.05] backdrop-blur-md border-purple-500/40 bg-[#2A2438]/55 p-4 text-center transition hover:bg-white/[0.06] focus-visible:outline-none focus-visible-ring-2 focus-visible-ring-2 focus-visible-ring-[c084fc]/40 ${FOCUS}`}>\n                <span className=\"flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/[0.05] bg-white/[0.05] drop-shadow-lg\">\n                  <ProfileIcon name=\"store\" className=\"h-6 w-6 text-[c084fc]\" />\n                </span>\n                <span className=\"text-xs font-medium text-white leading-none\">Shop</span>\n              </Link>\n            </li>\n            <li>\n              <Link\n                href={`/#feature-offer`}\n                aria-label=\"Offer\"\n                className={`relative flex flex-col items-center gap-2 rounded-xl border bg-white/[0.05] backdrop-blur-md border-amber-500/40 bg-[#2A2438]/55 p-4 text-center transition hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible-ring-2 focus-visible-ring-[fbbf24]/40 ${FOCUS}`}>\n                <span className=\"flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/[0.05] bg-white/[0.05] drop-shadow-lg\">\n                  <ProfileIcon name=\"bag\" className=\"h-6 w-6 text-[fbbf24]\" />\n                </span>\n                <span className=\"text-xs font-medium text-white leading-none\">Offer</span>\n              </Link>\n            </li>\n            <li>\n              <Link\n                href={`/#feature-create-room`}\n                aria-label=\"Create room\"\n                className={`relative flex flex-col items-center gap-2 rounded-xl border bg-white/[0.05] backdrop-blur-md border-emerald-500/40 bg-[#2A2438]/55 p-4 text-center transition hover:bg-white/[0.06] focus-visible:outline-none focus-visible-ring-2 focus-visible-ring-2 focus-visible-ring-[34d399]/40 ${FOCUS}`}>\n                <span className=\"flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/[0.05] bg-white/[0.05] drop-shadow-lg\">\n                  <ProfileIcon name=\"gamepad\" className=\"h-6 w-6 text-[34d399]\" />\n                </span>\n                <span className=\"text-xs font-medium text-white leading-none\">Create room</span>\n              </Link>\n            </li>\n            <li>\n              <Link\n                href={`/#feature-noble`}\n                aria-label=\"Noble\"\n                className={`relative flex flex-col items-center gap-2 rounded-xl border bg-white/[0.05] backdrop-blur-md border-purple-500/40 bg-[#2A2438]/55 p-4 text-center transition hover:bg-white/[0.06] focus-visible:outline-none focus-visible-ring-2 focus-visible-ring-2 focus-visible-ring-[a855f7]/40 ${FOCUS}`}>\n                <span className=\"flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/[0.05] bg-white/[0.05] drop-shadow-lg\">\n                  <ProfileIcon name=\"diamond\" className=\"h-6 w-6 text-[a855f7]\" />\n                </span>\n                <span className=\"text-xs font-medium text-white leading-none\">Noble</span>\n              </Link>\n            </li>\n          </ul>
              <li key={feature.label}>
                <Link
                  href={`/#feature-${feature.label.toLowerCase().replace(/\s+/g, "-")}`}
                  aria-label={feature.label}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#2A2438]/55 p-3 text-center transition hover:bg-white/[0.06] hover:border-[#8B5CF6]/40 ${FOCUS}`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.06] text-[#8B5CF6]">
                    <ProfileIcon name={feature.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-medium text-white leading-none">
                    {feature.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* MENU ROWS â€” Badge, Certification, Customer service, User feedback,
            Settings.

            WHY THESE ARE IN THE *SAME* `<ul>` AND NOT A NEW ONE. This is the whole
            point of the band: `divide-y` rules BETWEEN rows only, so adding rows
            here means each is separated from its neighbour by exactly one
            hairline. Starting a second `<ul>` â€” or a second `<section>` â€” would
            put a `border-t` from the new container directly against the last
            `divide-y` rule of this one, producing a visibly DOUBLED line where
            the two meet. One list is also why the card has no isolated boxes:
            `SURFACE` above carries the radius and `overflow-hidden`, so every row
            added to this list is automatically clipped by the card's own radius.

            THE ICON TILE. Every chip comes from the single `ICON_CHIP` token above, so
            the column of chips reads as one system down the whole card rather than as
            "the first two rows are styled and the rest are not". Each row reuses the
            identical markup via the shared `MENU_ROWS` map below rather than five
            hand-copied blocks â€” which is what previously let a row drift out of step
            with its neighbours. */}
        <ul className="mt-0">
          {MENU_ROWS.map((row) => (
            <li key={row.label} className="border-t border-white/[0.08]">
              <Link
                href={row.href}
                className={`flex items-center gap-3 px-4 py-3 transition hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF7A00] focus-visible:ring-offset-0 ${FOCUS}`}
              >
                <span className={ICON_CHIP}>
                  <ProfileIcon name={row.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white">
                  {row.label}
                </span>
                {/* INLINE INDICATOR, before the chevron. `shrink-0` keeps the
                    chevron pinned right no matter how long the status text is; the
                    label above is `flex-1 truncate`, so a long translation of either
                    text ellipsizes instead of pushing the chevron off the card. */}
                {row.status ? (
                  <span
                    className={`shrink-0 text-xs font-semibold ${
                      STATUS_TONE_CLASS[row.statusTone ?? "warn"]
                    }`}
                  >
                    {row.status}
                  </span>
                ) : null}
                <ProfileIcon name="chevron-right" className="h-4 w-4 shrink-0 text-[#A09AB0]/60" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}





