"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";

export type DemoHubCard = {
  id: string;
  shortName: string;
  name: string;
  locationLabel: string;
  tagline: string;
  address: string;
  heroImage: string;
};

type DemoHubSearchProps = {
  demos: DemoHubCard[];
  gridClassName?: string;
  cardClassName?: string;
  titleClassName?: string;
  placeholder?: string;
};

function matchesQuery(demo: DemoHubCard, q: string): boolean {
  if (!q) return true;
  const hay = [
    demo.id,
    demo.shortName,
    demo.name,
    demo.locationLabel,
    demo.tagline,
    demo.address,
  ]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => hay.includes(token));
}

export function DemoHubSearch({
  demos,
  gridClassName = "mt-6 grid gap-5 sm:grid-cols-2",
  cardClassName = "group overflow-hidden rounded-2xl border border-white/10 bg-surface transition hover:border-brass/50",
  titleClassName = "mt-1 font-display text-3xl text-offwhite group-hover:text-brass",
  placeholder = "Search demos by shop, area, address…",
}: DemoHubSearchProps) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query.trim());
  const filtered = useMemo(
    () => demos.filter((d) => matchesQuery(d, deferred)),
    [demos, deferred],
  );

  return (
    <div className="mt-8">
      <label className="sr-only" htmlFor="demo-hub-search">
        Search demos
      </label>
      <div className="relative max-w-xl">
        <input
          id="demo-hub-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          className="w-full rounded-xl border border-white/15 bg-black/25 px-4 py-3 text-sm text-offwhite outline-none ring-brass/30 placeholder:text-offwhite/35 focus:border-brass/50 focus:ring-2"
        />
        <p className="mt-2 text-xs text-offwhite/45" aria-live="polite">
          {filtered.length === demos.length
            ? `${demos.length} demo${demos.length === 1 ? "" : "s"}`
            : `${filtered.length} of ${demos.length} demos`}
        </p>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-xl border border-white/10 bg-surface/60 px-4 py-8 text-sm text-offwhite/55">
          No demos match “{deferred}”. Try another shop name, neighborhood, or slug.
        </p>
      ) : (
        <div className={gridClassName}>
          {filtered.map((tenant) => (
            <Link
              key={tenant.id}
              href={`/demo/${tenant.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className={cardClassName}
            >
              <div
                className="h-40 bg-cover bg-center"
                style={{ backgroundImage: `url(${tenant.heroImage})` }}
              />
              <div className="p-5">
                <p className="text-[10px] uppercase tracking-[0.25em] text-brass">
                  {tenant.locationLabel}
                </p>
                <h2 className={titleClassName}>{tenant.shortName}</h2>
                <p className="mt-2 text-sm text-offwhite/55">{tenant.tagline}</p>
                <p className="mt-1 text-xs text-offwhite/40">{tenant.address}</p>
                <p className="mt-4 flex items-center justify-between gap-3 text-xs text-offwhite/40">
                  <span>/demo/{tenant.id}</span>
                  <span className="text-brass group-hover:underline">Open demo ↗</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
