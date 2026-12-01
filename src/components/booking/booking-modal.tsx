"use client";

import { useRef, useState } from "react";
import {
  Check,
  CreditCard,
  ImagePlus,
  Upload,
  X,
} from "lucide-react";
import { useTenant } from "@/components/tenant/tenant-context";
import { useBooking, type Placement } from "./booking-context";
import { BookingRouter } from "./booking-router";
import {
  resolvePrimaryBookingProvider,
} from "@/lib/booking-providers";
import { cn } from "@/lib/utils";

const PLACEMENTS: Placement[] = [
  "Arm",
  "Back",
  "Chest",
  "Leg",
  "Ribs",
  "Neck / Hand",
  "Other",
];

/**
 * Aggregator booking for tattoo: keep consultation + reference upload + deposit,
 * but checkout routes through Square (or the shop's existing booker) — no proprietary calendar.
 */
export function BookingModal() {
  const tenant = useTenant();
  const { shop, depositAmount, barbers } = tenant;
  const booking = useBooking();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const primary = resolvePrimaryBookingProvider(tenant);

  if (!booking.open) return null;

  const canSubmit =
    booking.project.idea.trim().length > 8 &&
    booking.project.placement !== "" &&
    booking.details.name.trim() &&
    booking.details.phone.trim() &&
    booking.details.email.trim() &&
    booking.policyAccepted;

  const onFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const next = Array.from(files)
      .slice(0, 6)
      .map((f) => ({
        name: f.name,
        size: f.size,
        previewUrl: f.type.startsWith("image/")
          ? URL.createObjectURL(f)
          : undefined,
      }));
    booking.setProject({
      ...booking.project,
      referenceFiles: [...booking.project.referenceFiles, ...next].slice(0, 6),
    });
  };

  const removeFile = (name: string) => {
    booking.setProject({
      ...booking.project,
      referenceFiles: booking.project.referenceFiles.filter((f) => f.name !== name),
    });
  };

  const handleSubmit = () => {
    if (!canSubmit) return;
    booking.setDepositPaid(true);
    setSubmitted(true);
  };

  const close = () => {
    setSubmitted(false);
    booking.closeBooking();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close booking"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={close}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border border-brass/30 bg-surface shadow-2xl animate-slide-up sm:rounded-2xl"
      >
        <div className="border-b border-white/10 px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-brass">
                Request at {shop.shortName}
              </p>
              <h2
                id="booking-title"
                className="font-display text-2xl uppercase tracking-wide text-offwhite"
              >
                {submitted ? "Request sent" : "Consultation Request"}
              </h2>
            </div>
            <button
              type="button"
              onClick={close}
              className="rounded-full border border-white/15 p-2 text-offwhite/70 hover:border-brass hover:text-brass"
              aria-label="Close"
            >
              <X className="size-4" />
            </button>
          </div>
          <p className="mt-2 text-xs text-offwhite/50">
            Seamlessly integrates with your existing booking software.
          </p>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {submitted ? (
            <div className="space-y-5 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-brass/15 text-brass animate-scale-in">
                <Check className="size-8" />
              </div>
              <div>
                <h3 className="font-display text-2xl uppercase tracking-wide text-offwhite">
                  You&apos;re in the queue
                </h3>
                <p className="mt-2 text-sm text-offwhite/60">
                  We&apos;ll confirm via {primary.shortLabel}. Deposit of $
                  {depositAmount} applies toward your final piece.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-muted-barber/60 p-4 text-left text-sm">
                <Row label="Name" value={booking.details.name} />
                <Row label="Placement" value={booking.project.placement || "—"} />
                <Row
                  label="Refs"
                  value={
                    booking.project.referenceFiles.length
                      ? `${booking.project.referenceFiles.length} file(s)`
                      : "None"
                  }
                  last
                />
              </div>
              <a
                href={primary.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brass px-5 py-3 font-medium text-white transition hover:bg-amber"
              >
                <CreditCard className="size-4" />
                Continue on {primary.shortLabel}
              </a>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => booking.setSessionType("consultation")}
                  className={cn(
                    "rounded-xl border p-3 text-left transition",
                    booking.sessionType === "consultation" || !booking.sessionType
                      ? "border-brass bg-brass/10"
                      : "border-white/10 bg-muted-barber/50 hover:border-brass/40",
                  )}
                >
                  <p className="font-display text-base uppercase tracking-wide text-offwhite">
                    Free Consultation
                  </p>
                  <p className="mt-1 text-xs text-offwhite/60">
                    Design chat · placement · quote
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => booking.setSessionType("tattoo")}
                  className={cn(
                    "rounded-xl border p-3 text-left transition",
                    booking.sessionType === "tattoo"
                      ? "border-brass bg-brass/10"
                      : "border-white/10 bg-muted-barber/50 hover:border-brass/40",
                  )}
                >
                  <p className="font-display text-base uppercase tracking-wide text-offwhite">
                    Tattoo Session
                  </p>
                  <p className="mt-1 text-xs text-offwhite/60">
                    ${depositAmount} deposit via {primary.shortLabel}
                  </p>
                </button>
              </div>

              <label className="block space-y-1.5">
                <span className="text-sm text-offwhite/60">Your idea</span>
                <textarea
                  value={booking.project.idea}
                  onChange={(e) =>
                    booking.setProject({ ...booking.project, idea: e.target.value })
                  }
                  rows={3}
                  className="w-full rounded-xl border border-white/15 bg-charcoal px-3 py-2.5 text-offwhite outline-none focus:border-brass"
                  placeholder="Style, size, meaning — whatever helps the artist prep…"
                />
              </label>

              <div>
                <p className="mb-2 text-sm text-offwhite/60">Placement</p>
                <div className="flex flex-wrap gap-2">
                  {PLACEMENTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() =>
                        booking.setProject({ ...booking.project, placement: p })
                      }
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-sm transition",
                        booking.project.placement === p
                          ? "border-brass bg-brass text-white"
                          : "border-white/15 text-offwhite/80 hover:border-brass/40",
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm text-offwhite/60">Preferred artist</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => booking.setSelectedBarber("any")}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-sm transition",
                      booking.selectedBarber === "any"
                        ? "border-brass bg-brass text-white"
                        : "border-white/15 text-offwhite/80 hover:border-brass/40",
                    )}
                  >
                    Any available
                  </button>
                  {barbers.slice(0, 4).map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => booking.setSelectedBarber(b)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-sm transition",
                        booking.selectedBarber !== "any" &&
                          booking.selectedBarber?.id === b.id
                          ? "border-brass bg-brass text-white"
                          : "border-white/15 text-offwhite/80 hover:border-brass/40",
                      )}
                    >
                      {b.name.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-dashed border-brass/40 bg-brass/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-brass">
                  <ImagePlus className="size-4" />
                  <span className="text-sm font-medium">Upload reference images</span>
                </div>
                <p className="mb-3 text-xs text-offwhite/55">
                  Flash, sketches, or inspo — up to 6 files. Artists review these before your
                  consult.
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => onFiles(e.target.files)}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-full border border-brass/40 px-4 py-2 text-sm text-brass transition hover:bg-brass hover:text-white"
                >
                  <Upload className="size-4" />
                  Choose images
                </button>
                {booking.project.referenceFiles.length > 0 ? (
                  <ul className="mt-3 space-y-2">
                    {booking.project.referenceFiles.map((f) => (
                      <li
                        key={f.name}
                        className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-charcoal/60 px-3 py-2 text-sm text-offwhite/80"
                      >
                        <span className="truncate">{f.name}</span>
                        <button
                          type="button"
                          onClick={() => removeFile(f.name)}
                          className="text-xs text-offwhite/45 hover:text-brass"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block space-y-1.5 sm:col-span-2">
                  <span className="text-sm text-offwhite/60">Full name</span>
                  <input
                    value={booking.details.name}
                    onChange={(e) =>
                      booking.setDetails({ ...booking.details, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-charcoal px-3 py-2.5 text-offwhite outline-none focus:border-brass"
                    placeholder="Alex Rivera"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-sm text-offwhite/60">Phone</span>
                  <input
                    type="tel"
                    value={booking.details.phone}
                    onChange={(e) =>
                      booking.setDetails({ ...booking.details, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-charcoal px-3 py-2.5 text-offwhite outline-none focus:border-brass"
                    placeholder="(404) 555-0188"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-sm text-offwhite/60">Email</span>
                  <input
                    type="email"
                    value={booking.details.email}
                    onChange={(e) =>
                      booking.setDetails({ ...booking.details, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-charcoal px-3 py-2.5 text-offwhite outline-none focus:border-brass"
                    placeholder="you@email.com"
                  />
                </label>
              </div>

              <div className="rounded-xl border border-brass/30 bg-brass/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-brass">
                  <CreditCard className="size-4" />
                  <span className="text-sm font-medium">
                    Deposit via {primary.shortLabel}
                  </span>
                </div>
                <p className="text-sm text-offwhite/70">
                  {booking.sessionType === "consultation" || !booking.sessionType
                    ? "Consultations are free. If you lock a session, the deposit is collected in Square — never a second booking app."
                    : `A non-refundable $${depositAmount} deposit secures your chair and applies to the final cost. Paid through ${primary.shortLabel}.`}
                </p>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-muted-barber/40 p-3">
                <input
                  type="checkbox"
                  checked={booking.policyAccepted}
                  onChange={(e) => booking.setPolicyAccepted(e.target.checked)}
                  className="mt-1 size-4 accent-[var(--brass)]"
                />
                <span className="text-sm text-offwhite/70">
                  I agree to the Cancellation Policy. Deposits are non-refundable; 48-hour
                  notice required to reschedule.
                </span>
              </label>

              <button
                type="button"
                disabled={!canSubmit}
                onClick={handleSubmit}
                className="w-full rounded-full bg-brass px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-amber disabled:opacity-40"
              >
                Submit Request &amp; Pay Deposit via {primary.shortLabel}
              </button>

              <div className="border-t border-white/10 pt-5">
                <p className="mb-3 text-sm text-offwhite/60">
                  Prefer to book directly?
                </p>
                <BookingRouter
                  compact
                  title="Book Your Next Session"
                  description="We route you directly to our trusted booking partners."
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  last,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex justify-between gap-4 py-2",
        !last && "border-b border-white/8",
      )}
    >
      <span className="text-offwhite/50">{label}</span>
      <span className="text-right text-offwhite">{value}</span>
    </div>
  );
}
