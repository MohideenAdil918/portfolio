import { ASSET_BASE, asset } from "@/lib/asset";

/* ------------------------- showcase (VENTURE) ----------------------------- */

export interface ShowcaseProject {
  id: string;
  name: string;
  url: string;
  image: string;
  mobile1: string;
  mobile2: string;
  imageFit: "cover" | "contain" | "fill";
  gradient: string;
  textColor: string;
  shadow: string;
  headerText: string;
  color: string;
  description: string;
  features: string[];
  tech: { name: string; icon: string }[];
}

/** Design screenshots live in the Cloudflare R2 bucket "portfolio-designs" (source files: public/images/designs/). */
export const DESIGN_IMG_BASE = `${ASSET_BASE}/images/designs`;

/** Pre-generated width variants sit next to each original: desktop.webp -> desktop-560.webp. */
export const DESKTOP_WIDTHS = { widths: [360, 560, 800], full: 1440 };
export const SCREEN_WIDTHS = { widths: [240, 320], full: 562 };

/** srcset for an original `.webp` and its `-<w>.webp` variants (the original is the largest candidate). */
export function imgSrcSet(url: string, { widths, full }: { widths: number[]; full: number }) {
  return [...widths.map((w) => `${url.replace(/\.webp$/, `-${w}.webp`)} ${w}w`), `${url} ${full}w`].join(", ");
}

export const showcase: ShowcaseProject[] = [
  {
    id: "halvard",
    name: "Halvard Homes",
    url: "/halvard",
    image: `${DESIGN_IMG_BASE}/halvard/desktop.webp`,
    mobile1: `${DESIGN_IMG_BASE}/halvard/mobile-1.webp`,
    mobile2: `${DESIGN_IMG_BASE}/halvard/mobile-2.webp`,
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(124, 45, 18) 49.9%, rgb(194, 65, 12) 81.7%, rgb(251, 146, 60) 99.88%, rgb(254, 215, 170) 113.5%)",
    textColor: "text-neutral-200",
    shadow: "shadow-[0_0_30px_#4B4B49]",
    headerText: "A calm, editorial real-estate agency landing page that sells homes with big type and film.",
    color: "neutral",
    description:
      "Halvard is a real-estate agency landing page with oversized typography, a warm neutral palette and scroll-driven storytelling that lets the photography do the selling.",
    features: [
      "Oversized headline hero that opens into a full-bleed property photo",
      "Filmed walk-throughs so buyers can tour a home before visiting",
      "Smooth Lenis scrolling with GSAP ScrollTrigger reveals",
      "Property, invest and agent navigation with a one-tap call booking CTA",
    ],
    tech: [
      { name: "GSAP", icon: asset("/icons/gsap.svg") },
    ],
  },
  {
    id: "velloro",
    name: "Velloro",
    url: "/velloro",
    image: `${DESIGN_IMG_BASE}/velloro/desktop.webp`,
    mobile1: `${DESIGN_IMG_BASE}/velloro/mobile-1.webp`,
    mobile2: `${DESIGN_IMG_BASE}/velloro/mobile-2.webp`,
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(59, 7, 100) 49.9%, rgb(109, 40, 217) 81.7%, rgb(167, 139, 250) 99.88%, rgb(237, 233, 254) 113.5%)",
    textColor: "text-lime-200",
    shadow: "shadow-[0_0_30px_#D9F56B]",
    headerText: "A dark, cinematic luxury car rental landing page with a lime-accent booking bar.",
    color: "green",
    description:
      "Velloro is a luxury car rental landing page: a dramatic dark hero, a filterable fleet and a booking bar that gets visitors from browsing to reserving in seconds.",
    features: [
      "Class switcher (Sport, SUV, Sedan, Electric) with live 0-100, power and price stats",
      "Booking bar with driver option, round-trip toggle and pick-up and return dates",
      "Filterable vehicle fleet cards with colour swatches",
      "Animated trust counters and scroll choreography with GSAP and Lenis",
    ],
    tech: [
      { name: "GSAP", icon: asset("/icons/gsap.svg") },
    ],
  },
  {
    id: "leasora",
    name: "Leasora",
    url: "/leasora",
    image: `${DESIGN_IMG_BASE}/leasora/desktop.webp`,
    mobile1: `${DESIGN_IMG_BASE}/leasora/mobile-1.webp`,
    mobile2: `${DESIGN_IMG_BASE}/leasora/mobile-2.webp`,
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(80, 7, 36) 49.9%, rgb(190, 24, 93) 81.7%, rgb(244, 114, 182) 99.88%, rgb(252, 231, 243) 113.5%)",
    textColor: "text-emerald-100",
    shadow: "shadow-[0_0_30px_#9CC2A4]",
    headerText: "A landlord dashboard for rent, payouts and upkeep across every home you let.",
    color: "green",
    description:
      "Leasora is a single-page landlord dashboard that tracks rent collected, cash balance and payouts across a portfolio of rental homes, with a matching mobile app layout.",
    features: [
      "Net-income, rent-collected and costs tiles with sparkline trends",
      "Cash balance chart and a rent-this-month gauge showing who has paid",
      "Money moves feed, cards and wallet views for payouts",
      "Calendar, homes, tenants and settings pages, responsive down to a bottom tab bar",
    ],
    tech: [
      { name: "React", icon: asset("/icons/React_dark.svg") },
      { name: "GSAP", icon: asset("/icons/gsap.svg") },
    ],
  },
  {
    id: "dealcrest",
    name: "Dealcrest",
    url: "/dealcrest",
    image: `${DESIGN_IMG_BASE}/dealcrest/desktop.webp`,
    mobile1: `${DESIGN_IMG_BASE}/dealcrest/mobile-1.webp`,
    mobile2: `${DESIGN_IMG_BASE}/dealcrest/mobile-2.webp`,
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(113, 63, 18) 49.9%, rgb(202, 138, 4) 81.7%, rgb(250, 204, 21) 99.88%, rgb(254, 249, 195) 113.5%)",
    textColor: "text-orange-200",
    shadow: "shadow-[0_0_30px_#B8530F]",
    headerText: "A real-estate CRM that keeps listings, deals and client chat in one glass-clean workspace.",
    color: "orange",
    description:
      "Dealcrest is a real-estate CRM with listings, a deals pipeline and live chat, wrapped in a frosted-glass interface that stays readable on desktop and phone.",
    features: [
      "Commission chart and pipeline-by-stage board for deals",
      "Featured listing carousel with sale status and location",
      "Live chat with voice notes and photo threads from clients",
      "Daily agenda with viewings, calls and follow-ups",
    ],
    tech: [
      { name: "GSAP", icon: asset("/icons/gsap.svg") },
    ],
  },
  {
    id: "canvaro",
    name: "Canvaro",
    url: "/canvaro",
    image: `${DESIGN_IMG_BASE}/canvaro/desktop.webp`,
    mobile1: `${DESIGN_IMG_BASE}/canvaro/mobile-1.webp`,
    mobile2: `${DESIGN_IMG_BASE}/canvaro/mobile-2.webp`,
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(4, 47, 46) 49.9%, rgb(15, 118, 110) 81.7%, rgb(45, 212, 191) 99.88%, rgb(204, 251, 241) 113.5%)",
    textColor: "text-indigo-200",
    shadow: "shadow-[0_0_30px_#2C44F2]",
    headerText: "An art marketplace landing page where artwork cards fan out across a warm paper wall.",
    color: "blue",
    description:
      "Canvaro is an art marketplace landing page where artists exhibit and sell work and collectors find the piece they will live with, led by a fan of artwork cards.",
    features: [
      "Hero fan of artwork cards that spread out with artist handle tags",
      "Marketplace pitch for exhibiting, selling and collecting original work",
      "Studio Sessions feature with artist video and playback control",
      "Membership call to action with Lenis smooth scrolling and GSAP reveals",
    ],
    tech: [
      { name: "GSAP", icon: asset("/icons/gsap.svg") },
    ],
  },
];

/* ---------------------------- designs gallery ----------------------------- */

export interface Design {
  slug: string;
  name: string;
  kind: "website" | "app";
  tagline: string;
  url: string;
  /** desktop shot for websites, first phone shot for apps */
  image: string;
  /** extra phone shots (apps) */
  screens?: string[];
  accent: string;
}

export const designsIntro = {
  headingPlain: "DESIGN",
  headingAccent: "GALLERY",
};

export const designs: Design[] = [
  {
    slug: "halvard",
    name: "Halvard Homes",
    kind: "website",
    tagline: "Real-estate agency landing page",
    url: "/halvard",
    image: `${DESIGN_IMG_BASE}/halvard/desktop.webp`,
    accent: "#4B4B49",
  },
  {
    slug: "velloro",
    name: "Velloro",
    kind: "website",
    tagline: "Luxury car rental landing page",
    url: "/velloro",
    image: `${DESIGN_IMG_BASE}/velloro/desktop.webp`,
    accent: "#D9F56B",
  },
  {
    slug: "leasora",
    name: "Leasora",
    kind: "website",
    tagline: "Landlord dashboard for rent and payouts",
    url: "/leasora",
    image: `${DESIGN_IMG_BASE}/leasora/desktop.webp`,
    accent: "#2F5F86",
  },
  {
    slug: "dealcrest",
    name: "Dealcrest",
    kind: "website",
    tagline: "Real-estate CRM with deals and live chat",
    url: "/dealcrest",
    image: `${DESIGN_IMG_BASE}/dealcrest/desktop.webp`,
    accent: "#B8530F",
  },
  {
    slug: "canvaro",
    name: "Canvaro",
    kind: "website",
    tagline: "Art marketplace with fanned-out cards",
    url: "/canvaro",
    image: `${DESIGN_IMG_BASE}/canvaro/desktop.webp`,
    accent: "#2C44F2",
  },
  {
    slug: "hemlo",
    name: "Hemlo",
    kind: "website",
    tagline: "Home goods store with an admin dashboard",
    url: "/hemlo",
    image: `${DESIGN_IMG_BASE}/hemlo/desktop.webp`,
    accent: "#2F47D0",
  },
  {
    slug: "rivelle",
    name: "Rivelle",
    kind: "website",
    tagline: "Striped-shirt shop with a size finder and admin",
    url: "/rivelle/",
    image: `${DESIGN_IMG_BASE}/rivelle/desktop.webp`,
    accent: "#FF6B4A",
  },
  {
    slug: "aerivo",
    name: "Aerivo",
    kind: "website",
    tagline: "Private jet charter flight desk",
    url: "/aerivo",
    image: `${DESIGN_IMG_BASE}/aerivo/desktop.webp`,
    accent: "#E0AE62",
  },
  {
    slug: "convoya",
    name: "Convoya",
    kind: "website",
    tagline: "Customer messaging for SMS, WhatsApp and email",
    url: "/convoya",
    image: `${DESIGN_IMG_BASE}/convoya/desktop.webp`,
    accent: "#E4572E",
  },
  {
    slug: "clinira",
    name: "Clinira",
    kind: "website",
    tagline: "Clinic front desk with a WhatsApp inbox",
    url: "/clinira",
    image: `${DESIGN_IMG_BASE}/clinira/desktop.webp`,
    accent: "#0D5C55",
  },
  {
    slug: "pillora",
    name: "Pillora",
    kind: "website",
    tagline: "Pharmacy counter and back office",
    url: "/pillora",
    image: `${DESIGN_IMG_BASE}/pillora/desktop.webp`,
    accent: "#0F3D3A",
  },
  {
    slug: "oakhaus",
    name: "Oakhaus Studio",
    kind: "website",
    tagline: "Furniture store with a pinned film hero",
    url: "/oakhaus",
    image: `${DESIGN_IMG_BASE}/oakhaus/desktop.webp`,
    accent: "#A5532F",
  },
  {
    slug: "padelo",
    name: "Padelo",
    kind: "app",
    tagline: "Padel club court booking app",
    url: "/apps/padelo",
    image: `${DESIGN_IMG_BASE}/padelo/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/padelo/screen-2.webp`,
      `${DESIGN_IMG_BASE}/padelo/screen-3.webp`,
    ],
    accent: "#12294B",
  },
  {
    slug: "homora",
    name: "Homora",
    kind: "app",
    tagline: "Real estate app to buy or rent a home",
    url: "/apps/homora",
    image: `${DESIGN_IMG_BASE}/homora/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/homora/screen-2.webp`,
      `${DESIGN_IMG_BASE}/homora/screen-3.webp`,
    ],
    accent: "#1F3D36",
  },
  {
    slug: "trimly",
    name: "Trimly",
    kind: "app",
    tagline: "Salon and barber booking app with a cashback wallet",
    url: "/apps/trimly",
    image: `${DESIGN_IMG_BASE}/trimly/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/trimly/screen-2.webp`,
      `${DESIGN_IMG_BASE}/trimly/screen-3.webp`,
    ],
    accent: "#D93025",
  },
  {
    slug: "dentiva",
    name: "Dentiva",
    kind: "app",
    tagline: "Dental care app with booking and daily routines",
    url: "/apps/dentiva",
    image: `${DESIGN_IMG_BASE}/dentiva/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/dentiva/screen-2.webp`,
      `${DESIGN_IMG_BASE}/dentiva/screen-3.webp`,
    ],
    accent: "#0F6B63",
  },
  {
    slug: "parcely",
    name: "Parcely",
    kind: "app",
    tagline: "Parcel delivery app with live tracking",
    url: "/apps/parcely",
    image: `${DESIGN_IMG_BASE}/parcely/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/parcely/screen-2.webp`,
      `${DESIGN_IMG_BASE}/parcely/screen-3.webp`,
    ],
    accent: "#C8F03C",
  },
  {
    slug: "roamly",
    name: "Roamly",
    kind: "app",
    tagline: "Travel booking app for destinations and trips",
    url: "/apps/roamly",
    image: `${DESIGN_IMG_BASE}/roamly/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/roamly/screen-2.webp`,
      `${DESIGN_IMG_BASE}/roamly/screen-3.webp`,
    ],
    accent: "#E0A25A",
  },
  {
    slug: "brewly",
    name: "Brewly",
    kind: "app",
    tagline: "Coffee shop ordering and loyalty app",
    url: "/apps/brewly",
    image: `${DESIGN_IMG_BASE}/brewly/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/brewly/screen-2.webp`,
      `${DESIGN_IMG_BASE}/brewly/screen-3.webp`,
    ],
    accent: "#6B4130",
  },
  {
    slug: "bitely",
    name: "Bitely",
    kind: "app",
    tagline: "Food delivery app with live order tracking",
    url: "/apps/bitely",
    image: `${DESIGN_IMG_BASE}/bitely/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/bitely/screen-2.webp`,
      `${DESIGN_IMG_BASE}/bitely/screen-3.webp`,
    ],
    accent: "#E25B1C",
  },
  {
    slug: "kicksy",
    name: "Kicksy",
    kind: "app",
    tagline: "Sneaker store app",
    url: "/apps/kicksy",
    image: `${DESIGN_IMG_BASE}/kicksy/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/kicksy/screen-2.webp`,
      `${DESIGN_IMG_BASE}/kicksy/screen-3.webp`,
    ],
    accent: "#2B2420",
  },
  {
    slug: "fundly",
    name: "Fundly",
    kind: "app",
    tagline: "Personal money app with cards and analytics",
    url: "/apps/fundly",
    image: `${DESIGN_IMG_BASE}/fundly/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/fundly/screen-2.webp`,
      `${DESIGN_IMG_BASE}/fundly/screen-3.webp`,
    ],
    accent: "#2F5D3E",
  },
  {
    slug: "nutrio",
    name: "Nutrio",
    kind: "app",
    tagline: "Nutrition and fitness tracking app",
    url: "/apps/nutrio",
    image: `${DESIGN_IMG_BASE}/nutrio/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/nutrio/screen-2.webp`,
      `${DESIGN_IMG_BASE}/nutrio/screen-3.webp`,
    ],
    accent: "#C9F23A",
  },
  {
    slug: "examora",
    name: "Examora",
    kind: "app",
    tagline: "Exam management app for schools",
    url: "/apps/examora",
    image: `${DESIGN_IMG_BASE}/examora/screen-1.webp`,
    screens: [
      `${DESIGN_IMG_BASE}/examora/screen-2.webp`,
      `${DESIGN_IMG_BASE}/examora/screen-3.webp`,
    ],
    accent: "#1B3A6B",
  },
];
