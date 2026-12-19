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

export const showcase: ShowcaseProject[] = [
  {
    id: "arden",
    name: "Arden Homes",
    url: "/arden",
    image: `${DESIGN_IMG_BASE}/arden/desktop.webp`,
    mobile1: `${DESIGN_IMG_BASE}/arden/mobile-1.webp`,
    mobile2: `${DESIGN_IMG_BASE}/arden/mobile-2.webp`,
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(19, 19, 19) 49.9%, rgb(75, 75, 73) 81.7%, rgb(185, 185, 183) 99.88%, rgb(247, 246, 243) 113.5%)",
    textColor: "text-neutral-200",
    shadow: "shadow-[0_0_30px_#4B4B49]",
    headerText: "A calm, editorial real-estate agency landing page that sells homes with big type and film.",
    color: "neutral",
    description:
      "Arden is a real-estate agency landing page with oversized typography, a warm neutral palette and scroll-driven storytelling that lets the photography do the selling.",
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
    id: "strada",
    name: "Strada",
    url: "/strada",
    image: `${DESIGN_IMG_BASE}/strada/desktop.webp`,
    mobile1: `${DESIGN_IMG_BASE}/strada/mobile-1.webp`,
    mobile2: `${DESIGN_IMG_BASE}/strada/mobile-2.webp`,
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(10, 11, 9) 49.9%, rgb(47, 53, 39) 81.7%, rgb(150, 180, 60) 99.88%, rgb(217, 245, 107) 113.5%)",
    textColor: "text-lime-200",
    shadow: "shadow-[0_0_30px_#D9F56B]",
    headerText: "A dark, cinematic luxury car rental landing page with a lime-accent booking bar.",
    color: "green",
    description:
      "Strada is a luxury car rental landing page: a dramatic dark hero, a filterable fleet and a booking bar that gets visitors from browsing to reserving in seconds.",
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
    id: "myrtel",
    name: "Myrtel",
    url: "/myrtel",
    image: `${DESIGN_IMG_BASE}/myrtel/desktop.webp`,
    mobile1: `${DESIGN_IMG_BASE}/myrtel/mobile-1.webp`,
    mobile2: `${DESIGN_IMG_BASE}/myrtel/mobile-2.webp`,
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(30, 31, 30) 49.9%, rgb(47, 95, 134) 81.7%, rgb(156, 194, 164) 99.88%, rgb(238, 239, 233) 113.5%)",
    textColor: "text-emerald-100",
    shadow: "shadow-[0_0_30px_#9CC2A4]",
    headerText: "A landlord dashboard for rent, payouts and upkeep across every home you let.",
    color: "green",
    description:
      "Myrtel is a single-page landlord dashboard that tracks rent collected, cash balance and payouts across a portfolio of rental homes, with a matching mobile app layout.",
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
    id: "lintel",
    name: "Lintel",
    url: "/lintel",
    image: `${DESIGN_IMG_BASE}/lintel/desktop.webp`,
    mobile1: `${DESIGN_IMG_BASE}/lintel/mobile-1.webp`,
    mobile2: `${DESIGN_IMG_BASE}/lintel/mobile-2.webp`,
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(18, 23, 34) 49.9%, rgb(184, 83, 15) 81.7%, rgb(251, 146, 60) 99.88%, rgb(251, 220, 198) 113.5%)",
    textColor: "text-orange-200",
    shadow: "shadow-[0_0_30px_#B8530F]",
    headerText: "A real-estate CRM that keeps listings, deals and client chat in one glass-clean workspace.",
    color: "orange",
    description:
      "Lintel is a real-estate CRM with listings, a deals pipeline and live chat, wrapped in a frosted-glass interface that stays readable on desktop and phone.",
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
    id: "gesso",
    name: "Gesso",
    url: "/gesso",
    image: `${DESIGN_IMG_BASE}/gesso/desktop.webp`,
    mobile1: `${DESIGN_IMG_BASE}/gesso/mobile-1.webp`,
    mobile2: `${DESIGN_IMG_BASE}/gesso/mobile-2.webp`,
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(23, 20, 15) 49.9%, rgb(44, 68, 242) 81.7%, rgb(205, 189, 255) 99.88%, rgb(244, 241, 234) 113.5%)",
    textColor: "text-indigo-200",
    shadow: "shadow-[0_0_30px_#2C44F2]",
    headerText: "An art marketplace landing page where artwork cards fan out across a warm paper wall.",
    color: "blue",
    description:
      "Gesso is an art marketplace landing page where artists exhibit and sell work and collectors find the piece they will live with, led by a fan of artwork cards.",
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
  eyebrow: "Code and Chill",
  headingPlain: "DESIGN",
  headingAccent: "GALLERY",
};

export const designs: Design[] = [
  {
    slug: "arden",
    name: "Arden Homes",
    kind: "website",
    tagline: "Real-estate agency landing page",
    url: "/arden",
    image: `${DESIGN_IMG_BASE}/arden/desktop.webp`,
    accent: "#4B4B49",
  },
  {
    slug: "strada",
    name: "Strada",
    kind: "website",
    tagline: "Luxury car rental landing page",
    url: "/strada",
    image: `${DESIGN_IMG_BASE}/strada/desktop.webp`,
    accent: "#D9F56B",
  },
  {
    slug: "myrtel",
    name: "Myrtel",
    kind: "website",
    tagline: "Landlord dashboard for rent and payouts",
    url: "/myrtel",
    image: `${DESIGN_IMG_BASE}/myrtel/desktop.webp`,
    accent: "#2F5F86",
  },
  {
    slug: "lintel",
    name: "Lintel",
    kind: "website",
    tagline: "Real-estate CRM with deals and live chat",
    url: "/lintel",
    image: `${DESIGN_IMG_BASE}/lintel/desktop.webp`,
    accent: "#B8530F",
  },
  {
    slug: "gesso",
    name: "Gesso",
    kind: "website",
    tagline: "Art marketplace with fanned-out cards",
    url: "/gesso",
    image: `${DESIGN_IMG_BASE}/gesso/desktop.webp`,
    accent: "#2C44F2",
  },
];
