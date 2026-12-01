"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { getSupabaseClient, validateSupabaseConfig } from "@/lib/supabase/client";
import { exchangeSessionCookie } from "@/lib/supabase/auth-client";
import { FloatingField } from "@/components/auth/FloatingField";
import { SocialAuthRow } from "@/components/auth/SocialAuthRow";

const REMEMBER_KEY = "cc_remember_email";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Prefill the remembered email on mount.
  useEffect(() => {
    const remembered = window.localStorage.getItem(REMEMBER_KEY);
    if (remembered) {
      setEmail(remembered);
      setRememberMe(true);
    }
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);

    try {
      // Validate Supabase is configured before attempting sign-in
      const configError = validateSupabaseConfig();
      if (configError) {
        console.error("[Login] Supabase not configured:", configError);
        setError("Authentication is not configured. Please try again later.");
        setLoading(false);
        return;
      }

      // Persist / clear the remembered email.
      if (rememberMe) {
        window.localStorage.setItem(REMEMBER_KEY, email);
      } else {
        window.localStorage.removeItem(REMEMBER_KEY);
      }

      const supabase = getSupabaseClient();

      // Log the Supabase URL being used for debugging
      console.debug("[Login] Using Supabase URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);

      const { data, error: err } = await supabase.auth.signInWithPassword({ email, password });

      if (err) {
        console.error("[Login] Sign-in failed:", err.message, err);
        setError(err.message || "Failed to sign in. Please check your credentials and try again.");
        setLoading(false);
        return;
      }

      /* VERIFY THE SESSION BEFORE EXCHANGING IT.

         `signInWithPassword` resolves with `session: null` when the account exists
         but has not confirmed its email. The old code guarded the exchange with
         `if (data.session?.access_token)`, so that case SILENTLY SKIPPED the cookie
         step and then navigated to /discover anyway - the member landed on a
         protected route with no session cookie and was bounced straight back to
         /login with no explanation. Verifying here turns it into an explicit,
         actionable message, and keeps the navigation below honest: we only navigate
         once a cookie actually exists. */
      const accessToken = data.session?.access_token;
      if (!accessToken) {
        console.error("[Login] sign-in returned no session", {
          email,
          hasUser: Boolean(data.user),
          emailConfirmedAt: data.user?.email_confirmed_at ?? null,
        });
        setError(
          data.user
            ? "Your account is not confirmed yet. Please check your email for the confirmation link."
            : "Sign-in failed. Please try again."
        );
        setLoading(false);
        return;
      }

      /* Exchange the access token for an httpOnly session cookie so the server
         recognizes the user as authenticated on the landing screen.

         This AWAITS the cookie before navigating. Navigation used to be a separate
         statement after this block, and because the throw-on-failure happened inside
         the surrounding try, a failed exchange could still run `router.push` - firing
         a navigation to a screen the server considers signed out, which is what
         surfaced as a premature router navigation. Now the redirect below is
         reachable only on success. */
      await exchangeSessionCookie(accessToken);

      /* Land on EXPLORE, not the dashboard.

         Explore is the first tab and the product's core loop - it is where a member
         actually meets people. Sending a returning member to the moment feed on
         sign-in meant they opened the app to a wall of other people's clips instead
         of the thing they came back for. This also matches post-signup, which has
         always finished on /discover via OnboardingFlow.

         `replace`, not `push`: sign-in is a transition BETWEEN two states of the same
         session, so the login screen should not stay in history. Left there, a back
         press after signing in returns to a form the member already completed.

         `refresh()` follows the navigation rather than racing it. Called in the same
         tick it can refetch the login route's server components before the new route
         commits; after an awaited push the transition is scheduled with the cookie
         already in place, so the server components it renders see a real session. */
      router.replace("/discover");
      router.refresh();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Failed to sign in. Please try again.";
      console.error("[Login] Unexpected error at", process.env.NEXT_PUBLIC_SUPABASE_URL, ":", err);

      const originalError = err instanceof Error ? err : new Error(String(err));
      if (originalError.message.includes("Failed to fetch") || originalError.message.includes("Network error")) {
        setError("Authentication is not configured. Please contact support.");
      } else if (originalError.message.includes("Invalid login") || originalError.message.includes("Invalid credentials")) {
        setError("Invalid email or password. Please check your credentials and try again.");
      } else {
        setError(originalError.message || "Failed to sign in. Please try again.");
      }

      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
      {notice && (
        <div className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300">
          {notice}
        </div>
      )}

      <FloatingField
        id="email"
        label="Email or Username"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <FloatingField
        id="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {/* Remember me pill toggle */}
        <button
          type="button"
          role="switch"
          aria-checked={rememberMe}
          onClick={() => setRememberMe((prev) => !prev)}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span
            className={[
              "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200",
              "focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
              rememberMe ? "bg-brand-500" : "bg-white/20",
            ].join(" ")}
          >
            <span
              className={[
                "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200",
                rememberMe ? "translate-x-4.5" : "translate-x-0.5",
              ].join(" ")}
            />
          </span>
          <span className="text-sm text-white/70 group-hover:text-white transition-colors">Remember me</span>
        </button>

        <a
          href="/forgot-password"
          className="text-sm text-brand-400 transition hover:text-brand-300"
        >
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-1 w-full rounded-xl bg-[#FF5722] py-3.5 font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:bg-[#F4511E] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Signing in…" : "Sign In"}
      </button>

      <SocialAuthRow mode="signin" redirectTo="/dashboard" className="mt-2" />
    </form>
  );
}
