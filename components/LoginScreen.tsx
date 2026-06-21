"use client";

import { useEffect, useState } from "react";
import { supabase, supabaseConfigured } from "@/lib/supabaseClient";

type Props = {
  onSignedIn: (email: string) => void;
};

export default function LoginScreen({ onSignedIn }: Props) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [now, setNow] = useState(new Date());
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000 * 15);
    return () => clearInterval(t);
  }, []);

  function finish(userEmail: string) {
    setLeaving(true);
    setTimeout(() => onSignedIn(userEmail), 320);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!supabaseConfigured) {
      // Demo mode: no Supabase project connected yet. Any non-empty
      // email + password "signs in" so the prototype is fully clickable
      // before a real backend is wired up.
      if (!email || !password) {
        setError("Enter an email and password to continue.");
        return;
      }
      finish(email);
      return;
    }

    setLoading(true);
    try {
      if (mode === "signin") {
        const { data, error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) throw err;
        finish(data.user?.email || email);
      } else {
        const { data, error: err } = await supabase.auth.signUp({ email, password });
        if (err) throw err;
        if (!data.session) {
          setError("Account created — check your email to confirm, then sign in.");
          setMode("signin");
          setLoading(false);
          return;
        }
        finish(data.user?.email || email);
      }
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  const timeStr = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const dateStr = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className={"login-screen" + (leaving ? " leaving" : "")}>
      <div className="login-clock">{timeStr}</div>
      <div className="login-date">{dateStr}</div>

      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-avatar">{(email[0] || "?").toUpperCase()}</div>
        <div className="login-name">{email ? email.split("@")[0] : "Sign in"}</div>

        <div className="login-field">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />
        </div>
        <div className="login-field">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        <button className="login-submit" type="submit" disabled={loading}>
          {loading ? "Signing in…" : mode === "signin" ? "Sign in" : "Create account"}
        </button>

        <div className="login-error">{error}</div>

        {supabaseConfigured ? (
          <button
            type="button"
            className="login-toggle"
            onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); }}
          >
            {mode === "signin" ? (
              <>New here? <b>Create an account</b></>
            ) : (
              <>Already have one? <b>Sign in</b></>
            )}
          </button>
        ) : (
          <div className="login-demo-note">
            No Supabase project connected yet — running in demo mode. Any email + password
            unlocks the desktop. Add your Supabase URL and anon key to .env.local for real auth.
          </div>
        )}
      </form>

      <div className="login-power">
        <button title="Restart" onClick={() => location.reload()}>⟲</button>
        <button title="Shut down" onClick={() => location.reload()}>⏻</button>
      </div>
    </div>
  );
}
