import type { TenantBrand } from "@/lib/tenant-types";

const HERO =
  "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=2000&q=80";
const INK1 =
  "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=1200&q=80";
const INK2 =
  "https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?auto=format&fit=crop&w=1200&q=80";
const INK3 =
  "https://images.unsplash.com/photo-1612196808210-aae8f4c0f6b4?auto=format&fit=crop&w=1200&q=80";
const INK4 =
  "https://images.unsplash.com/photo-1545167622-3a6ac456afa0?auto=format&fit=crop&w=1200&q=80";
const STUDIO =
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1200&q=80";
const REALISM =
  "https://images.unsplash.com/photo-1612531385446-f7e6d131b2f7?auto=format&fit=crop&w=1200&q=80";
const TRAD =
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1200&q=80";

export const apexTenant: TenantBrand = {
  id: "apex",
  shop: {
    name: "Apex Tattoo Collective",
    shortName: "Apex Tattoo",
    tagline: "Permanent Art. Flawless Execution.",
    subtitle:
      "Custom tattoos, private suites, and a consultation-first booking flow — deposits secured, reference images uploaded, artists matched to your style.",
    phone: "(404) 555-0188",
    phoneHref: "tel:+14045550188",
    smsHref: "sms:+14045550188",
    email: "book@apextattoocollective.com",
    address: "3145 Peachtree Rd NE, Atlanta, GA 30305",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=3145+Peachtree+Rd+NE,+Atlanta,+GA+30305",
    mapsEmbed:
      "https://maps.google.com/maps?q=Buckhead,+Atlanta,+GA+30305&t=&z=14&ie=UTF8&iwloc=&output=embed",
    rating: 4.9,
    reviewCount: 186,
    instagram: "@apextattoocollective",
    locationLabel: "Buckhead · Atlanta",
    heroImage: HERO,
    heroEyebrow: "Atlanta · Custom Tattoos & Piercings",
    badges: ["Consultations First", "Sterile Private Suites", "5-Star Rated"],
  },
  theme: {
    charcoal: "#121212",
    surface: "#1E1E1E",
    mutedBarber: "#2A2A2A",
    brass: "#E11D48",
    amber: "#F97316",
    offwhite: "#F3F4F6",
  },
  features: { braiding: false, rentals: true },
  partner: {
    name: "COTGI",
    tagline: "Check. Fix. Grow.",
    url: "https://www.cotgi.com/",
    blurb:
      "Reference tattoo studio prototype for COTGI — portfolio-first booking with deposits and private station rentals ready to brand for any shop lead.",
  },
  hours: [
    { day: "Monday", open: "12:00 PM", close: "8:00 PM" },
    { day: "Tuesday", open: "12:00 PM", close: "8:00 PM" },
    { day: "Wednesday", open: "12:00 PM", close: "8:00 PM" },
    { day: "Thursday", open: "12:00 PM", close: "9:00 PM" },
    { day: "Friday", open: "12:00 PM", close: "9:00 PM" },
    { day: "Saturday", open: "11:00 AM", close: "8:00 PM" },
    { day: "Sunday", open: "12:00 PM", close: "6:00 PM" },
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
      description: "Choose from the collective wall — faster sit, fixed pricing.",
      duration: 60,
      price: 120,
      category: "Flash & Cover-ups",
    },
    {
      id: "coverup",
      title: "Cover-up / Rework",
      description:
        "Design session to transform or refresh existing ink. Quote after consult.",
      duration: 180,
      price: 200,
      category: "Flash & Cover-ups",
    },
    {
      id: "addon-color",
      title: "Color Pass",
      description: "Extra color density or multi-pass color work.",
      duration: 30,
      price: 75,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-touchup",
      title: "Healed Touch-up Window",
      description: "Complimentary touch-up window within 60 days (session fee waived).",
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
    "Add-ons",
  ],
  braidingHighlights: [
    {
      title: "Portfolio that closes the book",
      copy: "Masonry gallery of blackwork, realism, and traditional — clients pick an artist before they pick a date.",
    },
    {
      title: "Consult → deposit → session",
      copy: "Reference uploads, placement, and non-refundable deposits built into booking — not a 30-minute hair slot.",
    },
    {
      title: "Private stations for guest artists",
      copy: "Tier 4/5 residency portal so independents rent a suite with autoclave access and booking placement.",
    },
  ],
  barbers: [
    {
      id: "sarah",
      name: "Sarah Chen",
      title: "Blackwork & Fine Line",
      years: 9,
      bio: "High-contrast blackwork, ornamental, and delicate fine-line pieces.",
      photo:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      portfolio: [INK1, INK3, REALISM],
      rateLabel: "Starting at $175/hr",
      shopMinimum: 120,
    },
    {
      id: "marcus",
      name: "Marcus Hale",
      title: "American Traditional",
      years: 12,
      bio: "Bold traditional flash and custom neo-trad — clean lines, saturated color.",
      photo:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      portfolio: [TRAD, INK2, INK4],
      rateLabel: "Starting at $150/hr",
      shopMinimum: 100,
    },
    {
      id: "nova",
      name: "Nova Reyes",
      title: "Black & Grey Realism",
      years: 8,
      bio: "Portrait and nature realism with smooth gradients and surgical precision.",
      photo:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
      portfolio: [REALISM, INK4, INK1],
      rateLabel: "Starting at $200/hr",
      shopMinimum: 150,
    },
    {
      id: "jax",
      name: "Jax Ortega",
      title: "Neo-Traditional",
      years: 7,
      bio: "Illustrative neo-trad with floral motifs and cinematic shading.",
      photo:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
      portfolio: [INK2, TRAD, INK3],
      rateLabel: "Starting at $160/hr",
      shopMinimum: 100,
    },
  ],
  gallery: [
    {
      id: "g1",
      src: INK1,
      alt: "Ornamental blackwork sleeve detail",
      tag: "Blackwork",
      artist: "Sarah Chen",
      priceFrom: 175,
    },
    {
      id: "g2",
      src: TRAD,
      alt: "American traditional rose and dagger",
      tag: "Traditional",
      artist: "Marcus Hale",
      priceFrom: 150,
    },
    {
      id: "g3",
      src: REALISM,
      alt: "Black and grey realism portrait",
      tag: "Realism",
      artist: "Nova Reyes",
      priceFrom: 200,
    },
    {
      id: "g4",
      src: INK2,
      alt: "Neo-traditional floral piece",
      tag: "Neo-Traditional",
      artist: "Jax Ortega",
      priceFrom: 160,
    },
    {
      id: "g5",
      src: INK3,
      alt: "Fine-line geometric blackwork",
      tag: "Blackwork",
      artist: "Sarah Chen",
      priceFrom: 175,
    },
    {
      id: "g6",
      src: INK4,
      alt: "Realism wildlife study",
      tag: "Realism",
      artist: "Nova Reyes",
      priceFrom: 200,
    },
    {
      id: "g7",
      src: STUDIO,
      alt: "Apex private suite interior",
      tag: "Studio",
    },
    {
      id: "g8",
      src: TRAD,
      alt: "Bold traditional flash on forearm",
      tag: "Traditional",
      artist: "Marcus Hale",
      priceFrom: 150,
    },
  ],
  reviews: [
    {
      id: "r1",
      name: "Elena M.",
      rating: 5,
      text: "Consultation was thorough — they walked placement, sizing, and aftercare before I put down a deposit. Studio felt surgical-clean.",
      source: "Google",
    },
    {
      id: "r2",
      name: "Devon K.",
      rating: 5,
      text: "Uploaded reference photos in booking and Marcus nailed the traditional flash. Professional, on time, zero pressure.",
      source: "Yelp",
    },
    {
      id: "r3",
      name: "Priya S.",
      rating: 5,
      text: "Nova’s realism is next level. Deposit flow was clear and the private suite made a long session comfortable.",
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
  ],
  depositAmount: 100,
  rentalTiers: [
    {
      id: "flex",
      name: "Guest Day Suite",
      blurb: "Day rate for traveling or trial guest artists.",
      prices: { daily: 150, weekly: 650, monthly: 2200 },
      amenities: [
        "Private station for the booked day",
        "Autoclave access",
        "Client Wi-Fi",
      ],
    },
    {
      id: "standard",
      name: "Resident Station",
      blurb: "Named station with booking profile on the collective site.",
      prices: { daily: 120, weekly: 550, monthly: 1200 },
      amenities: [
        "Dedicated private station",
        "Online booking listing",
        "Shared sterilization lab",
      ],
      badge: "Most popular",
    },
    {
      id: "prime",
      name: "Prime Private Suite",
      blurb: "Front-of-house suite with featured artist placement.",
      prices: { daily: 180, weekly: 700, monthly: 1600 },
      amenities: [
        "Enclosed private suite",
        "Featured booking placement",
        "Dedicated display wall",
      ],
      badge: "High visibility",
    },
  ],
  openChairs: [
    {
      id: "s1",
      name: "Suite 2",
      location: "Main Floor",
      status: "Available Now",
      amenities: ["Private suite", "Autoclave access", "WiFi"],
      preferredTier: "standard",
      note: "$1,200/month · Includes autoclave access and WiFi — ideal for resident independents.",
    },
    {
      id: "s2",
      name: "Guest Bay",
      location: "Mid-week",
      status: "Part-Time / Daily",
      amenities: ["Day-rate flexible"],
      preferredTier: "flex",
      note: "Open for guest artists and short residencies.",
    },
    {
      id: "s3",
      name: "Suite 1 Waitlist",
      location: "Street Window",
      status: "Waitlist",
      amenities: ["Prime sightline"],
      preferredTier: "prime",
      note: "Join the waitlist for the next front-suite opening.",
    },
  ],
  meta: {
    title:
      "Custom Tattoos & Piercings in Atlanta | Apex Tattoo Collective",
    description:
      "Apex Tattoo Collective — custom tattoos, consultations with deposit booking, and private station rentals for independent artists. Buckhead, Atlanta.",
  },
  footerNote:
    "Reference prototype for COTGI tattoo outreach — portfolio-first booking, deposits, and Tier 4/5 station rentals ready to brand for any shop lead.",
};
