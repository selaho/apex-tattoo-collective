import type {
  BookingProviderId,
  BookingProviderLink,
  TenantBrand,
} from "@/lib/tenant-types";

export type { BookingProviderId, BookingProviderLink };

export const DEFAULT_BOOKING_PROVIDERS: BookingProviderLink[] = [
  {
    id: "booksy",
    label: "Book on Booksy",
    shortLabel: "Booksy",
    href: "https://booksy.com/",
  },
  {
    id: "square",
    label: "Book on Square",
    shortLabel: "Square",
    href: "https://squareup.com/us/en/appointments",
  },
  {
    id: "thecut",
    label: "Book on theCut",
    shortLabel: "theCut",
    href: "https://www.thecut.co/",
  },
];

export function resolveBookingProviders(
  tenant: Pick<TenantBrand, "bookingProviders">,
): BookingProviderLink[] {
  return tenant.bookingProviders?.length
    ? tenant.bookingProviders
    : DEFAULT_BOOKING_PROVIDERS;
}

export function resolvePrimaryBookingProvider(
  tenant: Pick<TenantBrand, "bookingProviders" | "primaryBookingProvider">,
): BookingProviderLink {
  const providers = resolveBookingProviders(tenant);
  const preferred = tenant.primaryBookingProvider || "square";
  return providers.find((p) => p.id === preferred) || providers[0]!;
}

export function bookViaLabel(
  tenant: Pick<TenantBrand, "bookingProviders" | "primaryBookingProvider">,
): string {
  const primary = resolvePrimaryBookingProvider(tenant);
  return `Book via ${primary.shortLabel}`;
}

export function bookingPoweredByLine(
  tenant: Pick<TenantBrand, "bookingProviders">,
): string {
  const names = resolveBookingProviders(tenant)
    .map((p) => p.shortLabel)
    .join(" / ");
  return `Booking powered by ${names}. Site managed by COTGI.`;
}
