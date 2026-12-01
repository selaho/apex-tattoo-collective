"use client";

import { ExternalLink } from "lucide-react";
import { useTenant } from "@/components/tenant/tenant-context";
import {
  bookingPoweredByLine,
  resolveBookingProviders,
} from "@/lib/booking-providers";
import { cn } from "@/lib/utils";

type BookingRouterProps = {
  className?: string;
  title?: string;
  description?: string;
  compact?: boolean;
};

export function BookingRouter({
  className,
  title = "Book Your Next Session",
  description = "We route you directly to our trusted booking partners. Click below to reserve your spot with our team.",
  compact = false,
}: BookingRouterProps) {
  const tenant = useTenant();
  const providers = resolveBookingProviders(tenant);

  return (
    <div className={cn("space-y-5", className)}>
      {!compact ? (
        <div>
          <h3 className="font-display text-2xl text-offwhite sm:text-3xl">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-offwhite/65">{description}</p>
          <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-brass">
            Seamlessly integrates with your existing booking software
          </p>
        </div>
      ) : null}

      <div className="grid gap-3">
        {providers.map((provider) => (
          <a
            key={provider.id}
            href={provider.href}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "group flex items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left transition",
              provider.id === (tenant.primaryBookingProvider || "square")
                ? "border-brass/50 bg-brass text-charcoal hover:bg-amber"
                : "border-white/15 bg-white/5 text-offwhite hover:border-brass/40 hover:bg-white/10",
            )}
          >
            <span className="text-base font-semibold">{provider.label}</span>
            <ExternalLink
              className={cn(
                "size-4 shrink-0 opacity-70 transition group-hover:opacity-100",
                provider.id === (tenant.primaryBookingProvider || "square")
                  ? "text-charcoal"
                  : "text-brass",
              )}
            />
          </a>
        ))}
      </div>

      <p className="text-xs text-offwhite/40">{bookingPoweredByLine(tenant)}</p>
      <p className="text-[11px] text-offwhite/35">
        Demo links open the partner home pages. Live sites connect your real Booksy / Square / theCut
        account — clients never switch apps.
      </p>
    </div>
  );
}
