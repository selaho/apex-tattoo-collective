"use client";

import { useMemo, useRef } from "react";
import {
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  ImagePlus,
  MessageSquare,
  Upload,
  User,
  X,
} from "lucide-react";
import { useTenant } from "@/components/tenant/tenant-context";
import {
  useBooking,
  type BookingStep,
  type Placement,
} from "./booking-context";
import { cn } from "@/lib/utils";

const STEPS: { id: BookingStep; label: string }[] = [
  { id: "session", label: "Session" },
  { id: "artist", label: "Artist" },
  { id: "project", label: "Project" },
  { id: "datetime", label: "When" },
  { id: "deposit", label: "Deposit" },
  { id: "confirm", label: "Done" },
];

const PLACEMENTS: Placement[] = [
  "Arm",
  "Back",
  "Chest",
  "Leg",
  "Ribs",
  "Neck / Hand",
  "Other",
];

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function nextDates(
  hours: { day: string; open: string; close: string }[],
  count = 14
) {
  const dates: { value: string; label: string; weekday: string }[] = [];
  const now = new Date();
  for (let i = 0; i < count + 7 && dates.length < count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const dayName = WEEKDAYS[d.getDay()];
    const entry = hours.find((h) => h.day === dayName);
    if (!entry || entry.open === "Closed") continue;
    const value = d.toISOString().slice(0, 10);
    dates.push({
      value,
      weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
      label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    });
  }
  return dates;
}

function googleCalendarUrl(opts: {
  title: string;
  details: string;
  date: string;
  time: string;
  duration: number;
}) {
  const parse = (date: string, time: string) => {
    const [hPart, rest] = time.split(" ");
    const [hh, mm] = hPart.split(":").map(Number);
    let hour = hh;
    if (rest === "PM" && hour !== 12) hour += 12;
    if (rest === "AM" && hour === 12) hour = 0;
    const start = new Date(`${date}T00:00:00`);
    start.setHours(hour, mm, 0, 0);
    const end = new Date(start.getTime() + opts.duration * 60_000);
    const fmt = (d: Date) =>
      d
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");
    return { start: fmt(start), end: fmt(end) };
  };
  const { start, end } = parse(opts.date, opts.time);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: opts.title,
    details: opts.details,
    dates: `${start}/${end}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function BookingModal() {
  const { barbers, timeSlots, hours, shop, depositAmount } = useTenant();
  const booking = useBooking();
  const dates = useMemo(() => nextDates(hours), [hours]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!booking.open) return null;

  const stepIndex = STEPS.findIndex((s) => s.id === booking.step);
  const artistName =
    booking.selectedBarber === "any"
      ? "Any Available Artist"
      : booking.selectedBarber?.name ?? "—";

  const sessionLabel =
    booking.selectedServices[0]?.title ||
    (booking.sessionType === "consultation"
      ? "Free Consultation"
      : "Tattoo Session");

  const canContinue =
    (booking.step === "session" && booking.sessionType !== null) ||
    (booking.step === "artist" && booking.selectedBarber !== null) ||
    (booking.step === "project" &&
      booking.project.idea.trim().length > 8 &&
      booking.project.placement !== "") ||
    (booking.step === "datetime" && booking.date && booking.time) ||
    (booking.step === "deposit" &&
      booking.details.name.trim() &&
      booking.details.phone.trim() &&
      booking.details.email.trim() &&
      booking.policyAccepted &&
      (!booking.requiresDeposit || booking.depositPaid));

  const goNext = () => {
    if (booking.step === "session") booking.setStep("artist");
    else if (booking.step === "artist") booking.setStep("project");
    else if (booking.step === "project") booking.setStep("datetime");
    else if (booking.step === "datetime") booking.setStep("deposit");
    else if (booking.step === "deposit") booking.setStep("confirm");
  };

  const goBack = () => {
    if (booking.step === "artist") booking.setStep("session");
    else if (booking.step === "project") booking.setStep("artist");
    else if (booking.step === "datetime") booking.setStep("project");
    else if (booking.step === "deposit") booking.setStep("datetime");
  };

  const onFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const next = Array.from(files).slice(0, 6).map((f) => ({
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
      referenceFiles: booking.project.referenceFiles.filter(
        (f) => f.name !== name
      ),
    });
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close booking"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={booking.closeBooking}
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
                Book at {shop.shortName}
              </p>
              <h2
                id="booking-title"
                className="font-display text-2xl uppercase tracking-wide text-offwhite"
              >
                {STEPS[stepIndex]?.label}
              </h2>
            </div>
            <button
              type="button"
              onClick={booking.closeBooking}
              className="rounded-full border border-white/15 px-3 py-1 text-sm text-offwhite/70 hover:border-brass hover:text-brass"
            >
              Close
            </button>
          </div>
          <div className="mt-4 flex gap-1.5">
            {STEPS.map((s, i) => (
              <div
                key={s.id}
                className={cn(
                  "h-1 flex-1 rounded-full transition-colors",
                  i <= stepIndex ? "bg-brass" : "bg-white/10"
                )}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {booking.step === "session" && (
            <div className="grid gap-3">
              <p className="text-sm text-offwhite/60">
                Tattoos aren&apos;t 30-minute appointments. Start with a consult
                or lock a session with a deposit.
              </p>
              <button
                type="button"
                onClick={() => booking.setSessionType("consultation")}
                className={cn(
                  "rounded-xl border p-4 text-left transition",
                  booking.sessionType === "consultation"
                    ? "border-brass bg-brass/10"
                    : "border-white/10 bg-muted-barber/50 hover:border-brass/40"
                )}
              >
                <p className="font-display text-lg uppercase tracking-wide text-offwhite">
                  Free Consultation
                </p>
                <p className="mt-1 text-sm text-offwhite/60">
                  15 mins · Design chat, placement &amp; quote · No deposit
                </p>
              </button>
              <button
                type="button"
                onClick={() => booking.setSessionType("tattoo")}
                className={cn(
                  "rounded-xl border p-4 text-left transition",
                  booking.sessionType === "tattoo"
                    ? "border-brass bg-brass/10"
                    : "border-white/10 bg-muted-barber/50 hover:border-brass/40"
                )}
              >
                <p className="font-display text-lg uppercase tracking-wide text-offwhite">
                  Tattoo Session
                </p>
                <p className="mt-1 text-sm text-offwhite/60">
                  Extended chair time · ${depositAmount} non-refundable deposit
                  required
                </p>
              </button>
            </div>
          )}

          {booking.step === "artist" && (
            <div className="grid gap-3">
              <button
                type="button"
                onClick={() => booking.setSelectedBarber("any")}
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-4 text-left transition",
                  booking.selectedBarber === "any"
                    ? "border-brass bg-brass/10"
                    : "border-white/10 bg-muted-barber/50 hover:border-brass/40"
                )}
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-muted-barber text-brass">
                  <User className="size-5" />
                </div>
                <div>
                  <p className="font-medium text-offwhite">
                    Any Available Artist
                  </p>
                  <p className="text-sm text-offwhite/55">
                    We&apos;ll match style after your consult
                  </p>
                </div>
              </button>
              {barbers.map((artist) => (
                <button
                  key={artist.id}
                  type="button"
                  onClick={() => booking.setSelectedBarber(artist)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border p-4 text-left transition",
                    booking.selectedBarber !== "any" &&
                      booking.selectedBarber?.id === artist.id
                      ? "border-brass bg-brass/10"
                      : "border-white/10 bg-muted-barber/50 hover:border-brass/40"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={artist.photo}
                    alt={artist.name}
                    className="size-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-offwhite">{artist.name}</p>
                    <p className="text-sm text-offwhite/55">{artist.title}</p>
                    {artist.rateLabel ? (
                      <p className="mt-0.5 text-xs text-brass">
                        {artist.rateLabel}
                        {artist.shopMinimum
                          ? ` · Min $${artist.shopMinimum}`
                          : ""}
                      </p>
                    ) : null}
                  </div>
                </button>
              ))}
            </div>
          )}

          {booking.step === "project" && (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <span className="text-sm text-offwhite/60">
                  Describe your idea
                </span>
                <textarea
                  rows={4}
                  value={booking.project.idea}
                  onChange={(e) =>
                    booking.setProject({
                      ...booking.project,
                      idea: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-charcoal px-3 py-2.5 text-offwhite outline-none focus:border-brass"
                  placeholder="Style, size, meaning, color vs black & grey…"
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
                        booking.setProject({
                          ...booking.project,
                          placement: p,
                        })
                      }
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-sm transition",
                        booking.project.placement === p
                          ? "border-brass bg-brass text-white"
                          : "border-white/15 text-offwhite/70 hover:border-brass/50"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm text-offwhite/60">
                  Upload reference images
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    onFiles(e.dataTransfer.files);
                  }}
                  className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-charcoal/60 px-4 py-8 text-center transition hover:border-brass/50"
                >
                  <Upload className="size-6 text-brass" />
                  <span className="text-sm text-offwhite/70">
                    Drag &amp; drop or click to upload
                  </span>
                  <span className="text-xs text-offwhite/40">
                    Mock upload — files stay in this browser only
                  </span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    onFiles(e.target.files);
                    e.target.value = "";
                  }}
                />
                {booking.project.referenceFiles.length > 0 ? (
                  <ul className="mt-3 space-y-2">
                    {booking.project.referenceFiles.map((f) => (
                      <li
                        key={f.name}
                        className="flex items-center gap-3 rounded-lg border border-white/10 bg-muted-barber/40 px-3 py-2"
                      >
                        {f.previewUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={f.previewUrl}
                            alt=""
                            className="size-10 rounded object-cover"
                          />
                        ) : (
                          <ImagePlus className="size-5 text-brass" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm text-offwhite">
                            {f.name}
                          </p>
                          <p className="text-xs text-offwhite/45">
                            {(f.size / 1024).toFixed(0)} KB
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${f.name}`}
                          onClick={() => removeFile(f.name)}
                          className="text-offwhite/45 hover:text-brass"
                        >
                          <X className="size-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          )}

          {booking.step === "datetime" && (
            <div className="space-y-5">
              <div>
                <p className="mb-2 text-sm text-offwhite/60">Select a date</p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {dates.map((d) => (
                    <button
                      key={d.value}
                      type="button"
                      onClick={() => booking.setDate(d.value)}
                      className={cn(
                        "min-w-[72px] rounded-xl border px-3 py-3 text-center transition",
                        booking.date === d.value
                          ? "border-brass bg-brass text-white"
                          : "border-white/10 bg-muted-barber/50 text-offwhite hover:border-brass/40"
                      )}
                    >
                      <div className="text-[11px] uppercase tracking-wide opacity-70">
                        {d.weekday}
                      </div>
                      <div className="font-medium">{d.label}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm text-offwhite/60">
                  {booking.sessionType === "consultation"
                    ? "15-min consult slots"
                    : "Session start times"}
                </p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      disabled={!booking.date}
                      onClick={() => booking.setTime(slot)}
                      className={cn(
                        "rounded-lg border px-2 py-2 text-sm transition disabled:opacity-40",
                        booking.time === slot
                          ? "border-brass bg-brass text-white"
                          : "border-white/10 bg-muted-barber/50 text-offwhite hover:border-brass/40"
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {booking.step === "deposit" && (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <span className="text-sm text-offwhite/60">Full name</span>
                <input
                  required
                  value={booking.details.name}
                  onChange={(e) =>
                    booking.setDetails({
                      ...booking.details,
                      name: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-charcoal px-3 py-2.5 text-offwhite outline-none focus:border-brass"
                  placeholder="Alex Rivera"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm text-offwhite/60">Phone</span>
                <input
                  required
                  type="tel"
                  value={booking.details.phone}
                  onChange={(e) =>
                    booking.setDetails({
                      ...booking.details,
                      phone: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-charcoal px-3 py-2.5 text-offwhite outline-none focus:border-brass"
                  placeholder="(404) 555-0188"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm text-offwhite/60">Email</span>
                <input
                  required
                  type="email"
                  value={booking.details.email}
                  onChange={(e) =>
                    booking.setDetails({
                      ...booking.details,
                      email: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-charcoal px-3 py-2.5 text-offwhite outline-none focus:border-brass"
                  placeholder="you@email.com"
                />
              </label>

              {booking.requiresDeposit ? (
                <div className="rounded-xl border border-brass/30 bg-brass/5 p-4">
                  <div className="mb-3 flex items-center gap-2 text-brass">
                    <CreditCard className="size-4" />
                    <span className="text-sm font-medium">
                      Secure your appointment
                    </span>
                  </div>
                  <p className="mb-4 text-sm text-offwhite/70">
                    A non-refundable ${depositAmount} deposit is required to
                    secure your appointment. This goes toward your final tattoo
                    cost.
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      className="rounded-lg border border-white/15 bg-charcoal px-3 py-2 text-sm text-offwhite outline-none focus:border-brass sm:col-span-2"
                      placeholder="Card number (demo) · 4242 4242 4242 4242"
                    />
                    <input
                      className="rounded-lg border border-white/15 bg-charcoal px-3 py-2 text-sm text-offwhite outline-none focus:border-brass"
                      placeholder="MM / YY"
                    />
                    <input
                      className="rounded-lg border border-white/15 bg-charcoal px-3 py-2 text-sm text-offwhite outline-none focus:border-brass"
                      placeholder="CVC"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => booking.setDepositPaid(true)}
                    className={cn(
                      "mt-3 w-full rounded-full px-4 py-2.5 text-sm font-medium transition",
                      booking.depositPaid
                        ? "bg-emerald-600 text-white"
                        : "bg-brass text-white hover:bg-amber"
                    )}
                  >
                    {booking.depositPaid
                      ? `Deposit of $${depositAmount} recorded`
                      : `Pay $${depositAmount} deposit (demo)`}
                  </button>
                </div>
              ) : (
                <p className="rounded-xl border border-white/10 bg-muted-barber/40 p-3 text-sm text-offwhite/65">
                  Consultations are free — no deposit today. We&apos;ll quote
                  your piece after the design chat.
                </p>
              )}

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-muted-barber/40 p-3">
                <input
                  type="checkbox"
                  checked={booking.policyAccepted}
                  onChange={(e) =>
                    booking.setPolicyAccepted(e.target.checked)
                  }
                  className="mt-1 size-4 accent-[var(--brass)]"
                />
                <span className="text-sm text-offwhite/70">
                  I agree to the Cancellation Policy (digital waiver). Deposits
                  are non-refundable; 48-hour notice required to reschedule.
                </span>
              </label>
            </div>
          )}

          {booking.step === "confirm" && (
            <div className="space-y-5 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-brass/15 text-brass animate-scale-in">
                <Check className="size-8" />
              </div>
              <div>
                <h3 className="font-display text-3xl uppercase tracking-wide text-offwhite">
                  You&apos;re locked in
                </h3>
                <p className="mt-2 text-offwhite/60">
                  Confirmation sent to {booking.details.email}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-muted-barber/60 p-4 text-left text-sm">
                <Row label="Session" value={sessionLabel} />
                <Row label="Artist" value={artistName} />
                <Row
                  label="Placement"
                  value={booking.project.placement || "—"}
                />
                <Row
                  label="Refs"
                  value={
                    booking.project.referenceFiles.length
                      ? `${booking.project.referenceFiles.length} file(s)`
                      : "None"
                  }
                />
                <Row
                  label="When"
                  value={`${booking.date} · ${booking.time}`}
                />
                {booking.requiresDeposit ? (
                  <Row
                    label="Deposit"
                    value={`$${depositAmount} paid (demo)`}
                    last
                  />
                ) : (
                  <Row label="Deposit" value="Not required" last />
                )}
              </div>
              <div className="rounded-xl border border-brass/25 bg-brass/5 p-4 text-left">
                <div className="mb-2 flex items-center gap-2 text-brass">
                  <MessageSquare className="size-4" />
                  <span className="text-sm font-medium">SMS preview</span>
                </div>
                <p className="text-sm text-offwhite/75">
                  {shop.name}: Hi {booking.details.name.split(" ")[0]}, your{" "}
                  {sessionLabel.toLowerCase()} is confirmed for {booking.date}{" "}
                  at {booking.time} with {artistName}. Reply STOP to opt out.
                </p>
              </div>
              <a
                href={googleCalendarUrl({
                  title: `${shop.name} — ${sessionLabel}`,
                  details: `With ${artistName}. ${booking.project.idea.slice(0, 120)}`,
                  date: booking.date,
                  time: booking.time,
                  duration: booking.totalDuration || 15,
                })}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brass px-5 py-3 font-medium text-white transition hover:bg-amber"
              >
                <CalendarPlus className="size-4" />
                Add to Google Calendar
              </a>
            </div>
          )}
        </div>

        {booking.step !== "confirm" && (
          <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
            <button
              type="button"
              onClick={goBack}
              disabled={booking.step === "session"}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2 text-sm text-offwhite/70 disabled:opacity-30"
            >
              <ChevronLeft className="size-4" /> Back
            </button>
            <div className="text-sm text-offwhite/55">
              {booking.requiresDeposit && booking.step === "deposit"
                ? `$${depositAmount} deposit`
                : booking.sessionType === "consultation"
                  ? "Free"
                  : null}
            </div>
            <button
              type="button"
              disabled={!canContinue}
              onClick={goNext}
              className="inline-flex items-center gap-1 rounded-full bg-brass px-4 py-2 text-sm font-medium text-white disabled:opacity-40 hover:bg-amber"
            >
              {booking.step === "deposit" ? "Confirm" : "Continue"}
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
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
        !last && "border-b border-white/8"
      )}
    >
      <span className="text-offwhite/50">{label}</span>
      <span className="text-right text-offwhite">{value}</span>
    </div>
  );
}
