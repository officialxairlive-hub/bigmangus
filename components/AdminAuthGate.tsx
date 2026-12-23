"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import { supabase, supabaseConfigured } from "@/lib/supabase";
import s from "@/styles/admin/auth.module.css";

function isAdminSession(session: Session | null): boolean {
  const role = session?.user?.app_metadata?.role;
  return role === "admin";
}

export default function AdminAuthGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(!supabaseConfigured);
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("biggmanguns@gmail.com");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!supabaseConfigured) {
    return <>{children}</>;
  }

  if (!ready) {
    return (
      <div className={s.screen}>
        <div className={s.card} style={{ textAlign: "center" }}>
          <div className={s.badge}>Big Man Guns</div>
          <p className={s.sub} style={{ margin: 0 }}>Checking admin session…</p>
        </div>
      </div>
    );
  }

  if (session && !isAdminSession(session)) {
    return (
      <div className={s.screen}>
        <div className={s.card}>
          <div className={s.badge}>Access Denied</div>
          <h1 className={s.title}>Admin Only</h1>
          <p className={s.sub}>
            Signed in as <strong>{session.user.email}</strong>, which does not have admin permission.
          </p>
          <button
            type="button"
            className={s.btn}
            onClick={() => supabase?.auth.signOut()}
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  if (!session) {
    const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!supabase) return;
      setBusy(true);
      setError(null);
      const { error: err } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (err) {
        setError(err.message || "Invalid email or password.");
      }
      setBusy(false);
    };

    return (
      <div className={s.screen}>
        <div className={s.card}>
          <div className={s.badge}>Protected Area</div>
          <h1 className={s.title}>Admin Sign In</h1>
          <p className={s.sub}>
            Manage Big Man Guns products, studio photos, storefront sections, and enquiries.
          </p>

          <form className={s.form} onSubmit={handleLogin}>
            <label className={s.label}>
              Admin Email
              <input
                type="email"
                className={s.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </label>

            <label className={s.label}>
              Password
              <input
                type="password"
                className={s.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="Enter your admin password"
                required
              />
            </label>

            {error && <p className={s.error}>{error}</p>}

            <button type="submit" className={s.btn} disabled={busy}>
              {busy ? "Signing in…" : "Sign In to Admin"}
            </button>
          </form>

          <p className={s.foot}>
            <Link href="/">← Back to Big Man Guns Website</Link>
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
