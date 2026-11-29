import type { TenantBrand } from "@/lib/tenant-types";

const BASE = "/tenants/long-island-ink";
const HERO = `${BASE}/hero-exterior.jpg`;
const EXTERIOR_NIGHT = `${BASE}/exterior-night.jpg`;
const LOBBY = `${BASE}/lobby-banner.png`;
const RECEPTION = `${BASE}/lobby-reception.jpg`;
const WAITING = `${BASE}/waiting-chairs.jpg`;
const COUNTER = `${BASE}/front-counter.jpg`;
const PRICES = `${BASE}/piercing-prices.jpg`;
const STATIONS_TEAL = `${BASE}/stations-turquoise.jpg`;
const STATIONS_WOOD = `${BASE}/stations-hardwood.jpg`;
const STATIONS_FIRE = `${BASE}/stations-fireplace.jpg`;
const MOTH = `${BASE}/ink-moth.png`;
const ELEPHANT = `${BASE}/ink-elephant.png`;
const CATRINA = `${BASE}/ink-catrina.jpg`;

export const longIslandInkTenant: TenantBrand = {
  id: "long-island-ink",
  shop: {
    name: "Long Island Ink Tattoos & Piercings",
    shortName: "Long Island Ink",
    tagline: "All Piercings $50. Custom Ink Daily.",
    subtitle:
      "Inman Park walk-ups welcome — tattoos, piercings, and a neon-lit Euclid Ave storefront. Book a consult, drop a deposit, or grab a $50 piercing same day.",
    phone: "(404) 205-5294",
    phoneHref: "tel:+14042055294",
    smsHref: "sms:+14042055294",
    email: "hello@longislandink.com",
    address: "1118 Euclid Ave NE #1, Atlanta, GA 30307, USA",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=1118+Euclid+Ave+NE,+Atlanta,+GA+30307",
    mapsEmbed:
      "https://maps.google.com/maps?q=1118+Euclid+Ave+NE,+Atlanta,+GA+30307&t=&z=15&ie=UTF8&iwloc=&output=embed",
    rating: 4.8,
    reviewCount: 226,
    instagram: "@LONGISLANDINK",
    locationLabel: "Inman Park · Euclid Ave",
    heroImage: HERO,
    heroEyebrow: "1118 Euclid · Co-branded with COTGI",
    badges: ["All Piercings $50", "Walk-ins Welcome", "5-Star Rated"],
  },
  theme: {
    charcoal: "#0B1220",
    surface: "#121A2B",
    mutedBarber: "#1C2740",
    brass: "#F43F5E",
    amber: "#38BDF8",
    offwhite: "#F8FAFC",
  },
  features: { braiding: false, rentals: true },
  partner: {
    name: "COTGI",
    tagline: "Check. Fix. Grow.",
    url: "https://www.cotgi.com/",
    blurb:
      "Long Island Ink × COTGI — portfolio-first booking, $50 piercing menu, deposit sessions, and station rentals ready for the Euclid Ave shop.",
  },
  hours: [
    { day: "Monday", open: "12:00 PM", close: "8:00 PM" },
    { day: "Tuesday", open: "12:00 PM", close: "8:00 PM" },
    { day: "Wednesday", open: "12:00 PM", close: "8:00 PM" },
    { day: "Thursday", open: "12:00 PM", close: "9:00 PM" },
    { day: "Friday", open: "12:00 PM", close: "9:00 PM" },
    { day: "Saturday", open: "11:00 AM", close: "9:00 PM" },
    { day: "Sunday", open: "12:00 PM", close: "7:00 PM" },
  ],
  services: [
    {
      id: "consult",
      title: "Free Consultation",
      description:
        "15-minute design chat — placement, size, style, and quote. No deposit required.",
      duration: 15,
      price: 0,
      category: "Consultations",
    },
    {
      id: "custom-session",
      title: "Custom Tattoo Session",
      description:
        "Dedicated chair time for custom work. $100 deposit applied to your final cost.",
      duration: 120,
      price: 150,
      category: "Custom Work",
    },
    {
      id: "flash",
      title: "Flash Piece",
      description: "Pick from the wall — faster sits with clear fixed pricing.",
      duration: 60,
      price: 100,
      category: "Flash & Cover-ups",
    },
    {
      id: "coverup",
      title: "Cover-up / Rework",
      description:
        "Transform existing ink. Quote after consult with reference uploads.",
      duration: 180,
      price: 180,
      category: "Flash & Cover-ups",
    },
    {
      id: "lobe",
      title: "Ear Lobe",
      description: "Single lobe piercing — jewelry options at the counter.",
      duration: 20,
      price: 30,
      category: "Piercings",
    },
    {
      id: "both-ears",
      title: "Both Ears",
      description: "Matched lobe set in one visit.",
      duration: 30,
      price: 50,
      category: "Piercings",
    },
    {
      id: "helix",
      title: "Helix / Cartilage",
      description: "Helix, tragus, rook, daith, conch, industrial and more.",
      duration: 25,
      price: 50,
      category: "Piercings",
    },
    {
      id: "nose",
      title: "Nose / Septum",
      description: "Nostril or septum — sterile setup, clear aftercare.",
      duration: 25,
      price: 50,
      category: "Piercings",
    },
    {
      id: "navel",
      title: "Navel",
      description: "Belly piercing with starter jewelry included.",
      duration: 25,
      price: 50,
      category: "Piercings",
    },
    {
      id: "lip-tongue",
      title: "Lip / Tongue / Smiley",
      description: "Oral piercings with shop-standard pricing.",
      duration: 25,
      price: 50,
      category: "Piercings",
    },
    {
      id: "nipple",
      title: "Nipple (single)",
      description: "Single nipple piercing — both $80 on the shop board.",
      duration: 30,
      price: 50,
      category: "Piercings",
    },
    {
      id: "addon-color",
      title: "Color Pass",
      description: "Extra color density or multi-pass color work.",
      duration: 30,
      price: 60,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-touchup",
      title: "Healed Touch-up Window",
      description: "Complimentary touch-up window within 60 days when applicable.",
      duration: 30,
      price: 0,
      category: "Add-ons",
      isAddon: true,
    },
  ],
  serviceCategories: [
    "Consultations",
    "Custom Work",
    "Flash & Cover-ups",
    "Piercings",
    "Add-ons",
  ],
  braidingHighlights: [
    {
      title: "Euclid Ave neon energy",
      copy: "Wave mural storefront, piercing board on the TVs, and a lobby that already sells the brand.",
    },
    {
      title: "All piercings $50",
      copy: "Transparent piercing menu (lobes from $30) baked into booking — walk-ins and appointments.",
    },
    {
      title: "Stations for guest artists",
      copy: "Tier 4/5 residency pitch with real suite photos from the floor.",
    },
  ],
  barbers: [
    {
      id: "val",
      name: "Val",
      title: "Lead Piercer",
      years: 8,
      bio: "Cartilage, septum, and navel specialist — the $50 piercing board is Val’s lane.",
      photo: COUNTER,
      portfolio: [PRICES, COUNTER, WAITING],
      rateLabel: "Piercings from $30",
      shopMinimum: 30,
    },
    {
      id: "marcus",
      name: "Marcus",
      title: "Black & Grey Realism",
      years: 10,
      bio: "Deaths-head moths, skull work, and high-contrast black & grey on torso and limbs.",
      photo: MOTH,
      portfolio: [MOTH, ELEPHANT, CATRINA],
      rateLabel: "Starting at $150/hr",
      shopMinimum: 100,
    },
    {
      id: "nova",
      name: "Nova",
      title: "Illustrative / Neo-Trad",
      years: 7,
      bio: "Elephant skulls, florals, and color accents that photograph clean for the portfolio wall.",
      photo: ELEPHANT,
      portfolio: [ELEPHANT, CATRINA, MOTH],
      rateLabel: "Starting at $160/hr",
      shopMinimum: 100,
    },
    {
      id: "jax",
      name: "Jax",
      title: "Portrait & Catrina",
      years: 9,
      bio: "Day-of-the-Dead portraiture and arm pieces with traditional flash energy behind the chair.",
      photo: CATRINA,
      portfolio: [CATRINA, MOTH, ELEPHANT],
      rateLabel: "Starting at $175/hr",
      shopMinimum: 120,
    },
  ],
  gallery: [
    {
      id: "g1",
      src: MOTH,
      alt: "Black and grey deaths-head hawkmoth sternum piece",
      tag: "Blackwork",
      artist: "Marcus",
      priceFrom: 150,
    },
    {
      id: "g2",
      src: ELEPHANT,
      alt: "Elephant skull forearm with rose and color tusks",
      tag: "Realism",
      artist: "Nova",
      priceFrom: 160,
    },
    {
      id: "g3",
      src: CATRINA,
      alt: "Catrina portrait and skull upper-arm piece",
      tag: "Realism",
      artist: "Jax",
      priceFrom: 175,
    },
    {
      id: "g4",
      src: HERO,
      alt: "Long Island Ink Euclid Ave mural and rose stairs",
      tag: "Studio",
    },
    {
      id: "g5",
      src: EXTERIOR_NIGHT,
      alt: "Night storefront with neon TATTOO and PIERCING signs",
      tag: "Studio",
    },
    {
      id: "g6",
      src: LOBBY,
      alt: "Lobby banner and screens — Long Island Ink branding",
      tag: "Studio",
    },
    {
      id: "g7",
      src: STATIONS_TEAL,
      alt: "Turquoise suite with adjustable tattoo chairs",
      tag: "Studio",
    },
    {
      id: "g8",
      src: STATIONS_WOOD,
      alt: "Hardwood floor stations with pop-art walls",
      tag: "Studio",
    },
    {
      id: "g9",
      src: STATIONS_FIRE,
      alt: "Fireplace room stations and neon TATTOO & PIERCING",
      tag: "Studio",
    },
    {
      id: "g10",
      src: PRICES,
      alt: "Piercing prices board — most piercings $50",
      tag: "Piercing",
      artist: "Val",
      priceFrom: 50,
    },
    {
      id: "g11",
      src: WAITING,
      alt: "Waiting chairs under the arched Euclid window",
      tag: "Studio",
    },
    {
      id: "g12",
      src: RECEPTION,
      alt: "Reception window with neon OPEN sign",
      tag: "Studio",
    },
  ],
  reviews: [
    {
      id: "r1",
      name: "Casey R.",
      rating: 5,
      text: "Walked in for a helix — $50 on the board, quick, clean, and the neon lobby vibe is unmatched on Euclid.",
      source: "Google",
    },
    {
      id: "r2",
      name: "Jordan M.",
      rating: 5,
      text: "Booked a consult, uploaded refs, paid the deposit online demo-style — the moth piece healed perfectly.",
      source: "Yelp",
    },
    {
      id: "r3",
      name: "Sam T.",
      rating: 5,
      text: "Staff walked the piercing menu clearly. Both ears done in one stop. Studio feels professional without being stuffy.",
      source: "Booksy",
    },
  ],
  timeSlots: [
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
  ],
  depositAmount: 100,
  rentalTiers: [
    {
      id: "flex",
      name: "Guest Day Station",
      blurb: "Day rate for traveling artists on the Euclid floor.",
      prices: { daily: 140, weekly: 600, monthly: 2000 },
      amenities: [
        "Adjustable chair for the booked day",
        "Shared sterilization",
        "Client Wi-Fi",
      ],
    },
    {
      id: "standard",
      name: "Resident Station",
      blurb: "Named station with booking profile on the shop site.",
      prices: { daily: 110, weekly: 500, monthly: 1200 },
      amenities: [
        "Dedicated station",
        "Online booking listing",
        "Lobby screen / portfolio placement",
      ],
      badge: "Most popular",
    },
    {
      id: "prime",
      name: "Front Suite",
      blurb: "High-visibility room near the neon storefront.",
      prices: { daily: 160, weekly: 650, monthly: 1500 },
      amenities: [
        "Front-of-house energy",
        "Featured booking placement",
        "Extra display wall",
      ],
      badge: "Street visibility",
    },
  ],
  openChairs: [
    {
      id: "s1",
      name: "Turquoise Suite Station",
      location: "Main floor · teal wall",
      status: "Available Now",
      amenities: ["Hydraulic chair", "Mirror + ring light", "WiFi"],
      preferredTier: "standard",
      note: "$1,200/month · Ideal for a resident tattooer with walk-in traffic.",
    },
    {
      id: "s2",
      name: "Guest Bay",
      location: "Hardwood room",
      status: "Part-Time / Daily",
      amenities: ["Day-rate flexible"],
      preferredTier: "flex",
      note: "Open for guest artists and short residencies.",
    },
    {
      id: "s3",
      name: "Window Station Waitlist",
      location: "Euclid street sightline",
      status: "Waitlist",
      amenities: ["Prime neon visibility"],
      preferredTier: "prime",
      note: "Join the waitlist for the next front-station opening.",
    },
  ],
  meta: {
    title:
      "Custom Tattoos & Piercings in Inman Park | Long Island Ink Atlanta",
    description:
      "Long Island Ink at 1118 Euclid Ave NE — custom tattoos, consultations with deposit booking, and all piercings from $30–$50. Inman Park, Atlanta.",
  },
  footerNote:
    "Co-branded COTGI demo for Long Island Ink — portfolio, piercing menu, deposit booking, and station rentals using the shop’s real Euclid Ave media.",
};
