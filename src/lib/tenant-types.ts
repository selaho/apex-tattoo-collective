export type ServiceCategory =
  | "Consultations"
  | "Custom Work"
  | "Flash & Cover-ups"
  | "Piercings"
  | "Add-ons";

export type Service = {
  id: string;
  title: string;
  description: string;
  duration: number;
  price: number;
  category: ServiceCategory;
  /** When true, shown as optional session add-ons. */
  isAddon?: boolean;
};

/** Tattoo artist (legacy field name `Barber` kept for shared shell compatibility). */
export type Barber = {
  id: string;
  name: string;
  title: string;
  years: number;
  bio: string;
  photo: string;
  portfolio: string[];
  /** Display rate, e.g. "Starting at $150/hr" */
  rateLabel?: string;
  /** Shop minimum for booking with this artist */
  shopMinimum?: number;
};

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  tag:
    | "Blackwork"
    | "Realism"
    | "Traditional"
    | "Neo-Traditional"
    | "Piercing"
    | "Studio";
  artist?: string;
  priceFrom?: number;
};

export type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  source: "Google" | "Yelp" | "Booksy";
};

export type BillingPeriod = "daily" | "weekly" | "monthly";

export type RentalTierId = "flex" | "standard" | "prime";

export type RentalTier = {
  id: RentalTierId;
  name: string;
  blurb: string;
  prices: Record<BillingPeriod, number>;
  amenities: string[];
  badge?: string;
};

export type ChairStatus = "Available Now" | "Part-Time / Daily" | "Waitlist";

export type OpenChair = {
  id: string;
  name: string;
  location: string;
  status: ChairStatus;
  amenities: string[];
  preferredTier: RentalTierId;
  note: string;
};

export type TenantTheme = {
  charcoal: string;
  surface: string;
  mutedBarber: string;
  brass: string;
  amber: string;
  offwhite: string;
};

export type ShopInfo = {
  name: string;
  shortName: string;
  tagline: string;
  subtitle: string;
  phone: string;
  phoneHref: string;
  smsHref: string;
  email: string;
  address: string;
  mapsUrl: string;
  mapsEmbed: string;
  rating: number;
  reviewCount: number;
  instagram: string;
  facebook?: string;
  locationLabel: string;
  heroImage: string;
  heroEyebrow: string;
  badges: string[];
};

export type PartnerBrand = {
  name: string;
  tagline: string;
  url: string;
  blurb: string;
};

export type TenantFeatures = {
  braiding: boolean;
  rentals: boolean;
};

export type BookingProviderId = "booksy" | "square" | "thecut";

export type BookingProviderLink = {
  id: BookingProviderId;
  label: string;
  shortLabel: string;
  /** Demo placeholder — production wires the shop's real booker URL. */
  href: string;
};

export type TenantBrand = {
  id: string;
  shop: ShopInfo;
  theme: TenantTheme;
  features: TenantFeatures;
  partner: PartnerBrand;
  hours: { day: string; open: string; close: string }[];
  services: Service[];
  serviceCategories: ServiceCategory[];
  braidingHighlights: { title: string; copy: string }[];
  barbers: Barber[];
  gallery: GalleryItem[];
  reviews: Review[];
  timeSlots: string[];
  rentalTiers: RentalTier[];
  openChairs: OpenChair[];
  /** Non-refundable deposit applied to final tattoo cost */
  depositAmount: number;
  /** Aggregator: keep the shop's existing bookers (Booksy / Square / theCut). */
  bookingProviders?: BookingProviderLink[];
  primaryBookingProvider?: BookingProviderId;
  meta: {
    title: string;
    description: string;
  };
  footerNote: string;
};
