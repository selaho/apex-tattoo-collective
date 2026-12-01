"use client";

import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SITE_NAME } from "@/lib/site";

function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const nextPath = search.get("next") || "/";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/gate/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.detail || "Sign in failed.");
        return;
      }
      router.replace(nextPath.startsWith("/") ? nextPath : "/");
      router.refresh();
    } catch {
      setError("Could not reach the server.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-[#0f1216] px-4 py-12 text-[#e8eaed]">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#171a1f] p-7 shadow-2xl shadow-black/40">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-500/90">
          COTGI · Check. Fix. Grow.
        </p>
        <h1 className="mt-3 text-xl font-semibold tracking-tight">GateKeeper</h1>
        <p className="mt-1 text-sm text-white/55">
          Sign in to {SITE_NAME}. Shop demo links stay available for pitches.
        </p>
        <form className="mt-6 space-y-4" onSubmit={onSubmit} autoComplete="on">
          <div>
            <label htmlFor="username" className="mb-1.5 block text-xs font-medium text-white/70">
              Username
            </label>
            <input
              id="username"
              name="username"
              autoComplete="username"
              required
              autoFocus
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-black/30 px-3 py-2.5 text-sm outline-none ring-amber-500/40 focus:ring-2"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-white/70">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-black/30 px-3 py-2.5 text-sm outline-none ring-amber-500/40 focus:ring-2"
            />
          </div>
          {error ? (
            <p className="text-sm text-red-400" role="alert">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-lg bg-amber-600 px-3 py-2.5 text-sm font-semibold text-black transition hover:bg-amber-500 disabled:opacity-60"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-svh items-center justify-center bg-[#0f1216] text-white/60">
          Loading…
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
