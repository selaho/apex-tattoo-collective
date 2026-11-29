"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useTenant } from "@/components/tenant/tenant-context";
import { cn } from "@/lib/utils";

export function Gallery() {
  const { gallery } = useTenant();
  const filters = [
    "All",
    ...Array.from(new Set(gallery.map((g) => g.tag))),
  ] as const;
  const [filter, setFilter] = useState<string>("All");
  const [lightbox, setLightbox] = useState<(typeof gallery)[number] | null>(
    null
  );
  const items =
    filter === "All" ? gallery : gallery.filter((g) => g.tag === filter);

  return (
    <section id="gallery" className="scroll-mt-24 bg-muted-barber py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.3em] text-brass">
              Portfolio
            </p>
            <h2 className="mt-2 font-display text-4xl uppercase tracking-wide text-offwhite sm:text-5xl">
              Permanent art that sells itself
            </h2>
            <p className="mt-3 text-sm text-offwhite/55">
              Blackwork, realism, traditional, neo-trad — tap any piece for the
              artist and starting rate.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm transition",
                  filter === f
                    ? "border-brass bg-brass text-white"
                    : "border-white/15 bg-charcoal text-offwhite/65 hover:border-brass/40"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightbox(item)}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl border border-white/10 bg-surface focus:outline-none focus:ring-2 focus:ring-brass animate-rise"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                className="w-full object-cover transition duration-500 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 transition group-hover:opacity-100">
                <div className="p-4 text-left text-white">
                  <p className="text-sm font-medium">{item.alt}</p>
                  <p className="mt-1 text-xs text-white/80">
                    {item.artist ? `${item.artist}` : item.tag}
                    {typeof item.priceFrom === "number"
                      ? ` · from $${item.priceFrom}`
                      : ""}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            aria-label="Close lightbox"
            onClick={() => setLightbox(null)}
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-brass/30 bg-surface animate-scale-in">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-charcoal/90 p-2 text-offwhite shadow"
              aria-label="Close"
            >
              <X className="size-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[75vh] w-full object-contain"
            />
            <p className="px-4 py-3 text-sm text-offwhite/70">
              {lightbox.alt}
              {lightbox.artist ? ` · ${lightbox.artist}` : ""}
              {typeof lightbox.priceFrom === "number"
                ? ` · from $${lightbox.priceFrom}`
                : ` · ${lightbox.tag}`}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
