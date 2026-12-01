"use client";

import { useMemo, useState } from "react";
import { Clock, Plus } from "lucide-react";
import type { ServiceCategory } from "@/lib/data";
import { useBooking } from "@/components/booking/booking-context";
import { useTenant } from "@/components/tenant/tenant-context";
import { cn } from "@/lib/utils";

const FEATURED = [
  { id: "consult", blurb: "Design chat, placement & quote — no deposit." },
  {
    id: "custom-session",
    blurb: "Dedicated chair time with $100 deposit toward final cost.",
  },
  { id: "helix", blurb: "Cartilage & most piercings — $50 on the board." },
  { id: "flash", blurb: "Wall flash — faster sits, fixed pricing." },
] as const;

export function Services() {
  const { services, serviceCategories, depositAmount } = useTenant();
  const { openBooking } = useBooking();
  const baseCategories = serviceCategories.filter((c) => c !== "Add-ons");
  const [category, setCategory] = useState<ServiceCategory>(
    baseCategories[0] ?? "Consultations"
  );

  const featured = useMemo(
    () =>
      FEATURED.map((f) => {
        const service = services.find((s) => s.id === f.id);
        return service ? { ...service, blurb: f.blurb } : null;
      }).filter(Boolean),
    [services]
  );

  const items = services.filter(
    (s) => s.category === category && !s.isAddon
  );
  const addons = services.filter((s) => s.isAddon || s.category === "Add-ons");

  return (
    <section id="services" className="scroll-mt-24 bg-charcoal py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-brass">
            Sessions
          </p>
          <h2 className="mt-2 font-display text-4xl uppercase tracking-wide text-offwhite sm:text-5xl">
            Consultations, custom work &amp; flash
          </h2>
          <p className="mt-3 text-offwhite/60">
            Request a free consult or lock a session with a ${depositAmount}{" "}
            deposit via Square. Keep your booker — we route clients there.
          </p>
        </div>

        <div className="mb-12 grid gap-4 sm:grid-cols-3">
          {featured.map((service, i) =>
            service ? (
              <article
                key={service.id}
                className="rounded-2xl border border-white/10 bg-surface p-5 animate-rise"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <p className="text-[10px] uppercase tracking-[0.25em] text-brass">
                  Featured
                </p>
                <h3 className="mt-2 font-display text-2xl uppercase tracking-wide text-offwhite">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-offwhite/55">{service.blurb}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-display text-2xl text-brass">
                    {service.price === 0 ? "Free" : `$${service.price}+`}
                  </span>
                  <button
                    type="button"
                    onClick={() => openBooking({ service })}
                    className="rounded-full bg-brass px-4 py-2 text-sm font-medium text-white transition hover:bg-amber"
                  >
                    Book via Square
                  </button>
                </div>
              </article>
            ) : null
          )}
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {baseCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition",
                category === cat
                  ? "border-brass bg-brass text-white"
                  : "border-white/15 bg-muted-barber text-offwhite/70 hover:border-brass/50 hover:text-brass"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((service, i) => (
            <article
              key={service.id}
              className="group rounded-2xl border border-white/10 bg-surface p-5 transition hover:border-brass/40 animate-rise"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl uppercase tracking-wide text-offwhite">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-offwhite/60">
                    {service.description}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-offwhite/45">
                    <Clock className="size-3.5" />
                    {service.duration} mins
                  </p>
                </div>
                <p className="font-display text-3xl text-brass">
                  {service.price === 0 ? "Free" : `$${service.price}+`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openBooking({ service })}
                className="mt-5 w-full rounded-full border border-brass/40 py-2.5 text-sm font-medium text-brass transition group-hover:bg-brass group-hover:text-white"
              >
                Book via Square
              </button>
            </article>
          ))}
        </div>

        <div
          id="addons"
          className="mt-14 scroll-mt-24 rounded-3xl border border-brass/25 bg-muted-barber p-6 sm:p-8"
        >
          <div className="mb-6 flex items-start gap-3">
            <div className="rounded-full bg-brass/15 p-2 text-brass">
              <Plus className="size-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-brass">
                Session add-ons
              </p>
              <h3 className="mt-1 font-display text-3xl uppercase tracking-wide text-offwhite">
                Color passes &amp; touch-ups
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-offwhite/60">
                Optional extras discussed at consult — shown here for transparency
                on the demo.
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {addons.map((addon) => (
              <div
                key={addon.id}
                className="rounded-2xl border border-white/10 bg-charcoal/60 px-4 py-3"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-medium text-offwhite">{addon.title}</p>
                  <p className="text-brass">
                    {addon.price === 0 ? "Incl." : `+$${addon.price}`}
                  </p>
                </div>
                <p className="mt-1 text-xs text-offwhite/50">
                  {addon.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
