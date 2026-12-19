/* ==========================================================================
 *  PORTFOLIO CONTENT — 1:1 with https://parthh.in/
 * ========================================================================== */

import { ASSET_BASE, asset } from "@/lib/utils";

export const profile = {
  name: "Mohideen Adil",
  firstName: "Mohideen",
  lastName: "Adil",
  role: "Full Stack Dev,",
  roleSuffix: "& DESIGNER",
  titleRole: "Developer, Freelancer & Founder; Problem Solver",
  taglineSmall: "I design and build products that",
  taglineSerif: "deliver real impact.",
  availability: "Available for work",
  location: "Dubai",
  locationCountry: "UNITED ARAB EMIRATES",
  locationShort: "Dubai, UAE",
  email: "mohideenadil@gmail.com",
  phones: [
    { country: "UAE", display: "+971 56 468 7193", number: "+971564687193" },
    { country: "India", display: "+91 86187 64453", number: "+918618764453" },
  ],
  bio: "Full-Stack Developer, Freelancer, Software Engineer, and Problem Solver. Passionate about building innovative products and web apps that deliver exceptional user experiences.",
  eyebrowRole: "Creative Engineer",
  eyebrowTagline: "Building the Future",
};

export const nav = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Blogs", href: "#contact" },
];

export const navMore = [
  { label: "Links", sub: "Socials & Profiles", href: "#contact" },
  { label: "Uses", sub: "My gear & software", href: "#skills" },
  { label: "Gallery", sub: "Code and Chill designs", href: "#designs" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/ksparth12", hover: "#22c55e" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ksparth128", hover: "#0A66C2" },
  { label: "X", href: "https://x.com/ksparth12", hover: "#1DA1F2" },
  { label: "Telegram", href: "https://t.me/ksparth12", hover: "#26A5E4" },
  { label: "Instagram", href: "https://instagram.com/ksparth12", hover: "#E4405F" },
  { label: "WhatsApp", href: "https://wa.me/971564687193", hover: "#25D366" },
];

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


/* ------------------------------ skillset ---------------------------------- */

export const skillset: {
  name: string;
  icon: string;
  iconLight?: string;
  invertInLight?: boolean;
  invertInDark?: boolean;
}[] = [
  { name: "ReactJS", icon: asset("/icons/React_dark.svg"), iconLight: asset("/icons/React_light.svg") },
  { name: "NextJS", icon: asset("/icons/nextjs_icon_dark.svg"), invertInLight: true },
  { name: "TypeScript", icon: asset("/icons/typescript.svg") },
  { name: "Tailwind CSS", icon: asset("/icons/tailwindcss.svg") },
  { name: "Motion", icon: asset("/icons/Motion_dark.svg"), iconLight: asset("/icons/Motion_light.svg") },
  { name: "Sanity", icon: asset("/icons/Sanity_dark.svg"), iconLight: asset("/icons/Sanity_light.svg") },
  { name: "Contentful", icon: asset("/icons/contentful.svg"), invertInDark: true },
  { name: "NodeJS", icon: asset("/icons/nodejs.svg") },
  { name: "ExpressJS", icon: asset("/icons/Express.js_dark.svg"), iconLight: asset("/icons/Express.js_light.svg") },
  { name: "PostgreSQL", icon: asset("/icons/postgresql.svg") },
  { name: "MongoDB", icon: asset("/icons/MongoDB_dark.svg"), iconLight: asset("/icons/MongoDB_light.svg") },
  { name: "Prisma", icon: asset("/icons/Prisma_dark.svg"), iconLight: asset("/icons/Prisma_light.svg") },
  { name: "Zustand", icon: asset("/icons/zustand-original.svg") },
  { name: "Zod", icon: asset("/icons/zod.svg") },
  { name: "pnpm", icon: asset("/icons/Pnpm_dark.svg"), iconLight: asset("/icons/Pnpm_light.svg") },
  { name: "Bun", icon: asset("/icons/bun.svg") },
  { name: "Git", icon: asset("/icons/git.svg") },
  { name: "GitHub", icon: asset("/icons/GitHub_dark.svg"), iconLight: asset("/icons/GitHub_light.svg") },
  { name: "Vercel", icon: asset("/icons/Vercel_dark.svg"), iconLight: asset("/icons/Vercel_light.svg") },
  {
    name: "AWS",
    icon: asset("/icons/Amazon Web Services_dark.svg"),
    iconLight: asset("/icons/Amazon Web Services_light.svg"),
  },
  { name: "Docker", icon: asset("/icons/docker.svg") },
  { name: "Expo", icon: asset("/icons/expo.svg"), invertInDark: true },
  { name: "Clerk", icon: asset("/icons/Clerk_dark.svg"), iconLight: asset("/icons/Clerk_light.svg") },
  { name: "Linux", icon: asset("/icons/linux.svg") },
];

export const skillsIntro = {
  eyebrow: "MY SKILLSET",
  headingPlain: "The Magic ",
  headingAccent: "Behind",
};

/* ------------------------- qualities marquee ------------------------------ */

export const qualities = [
  "User-Friendly",
  "Adaptive",
  "Fluid",
  "Future-Proof",
  "SEO-Ready",
  "Immersive",
  "Protected",
  "Dependable",
  "Captivating",
];

/* ------------------------------- about ------------------------------------ */

export const aboutIntro = {
  label: "A QUICK GLANCE",
  headline: "Building the bridge between ideas and ",
  headlineHighlight: "experiences",
  paragraphs: [
    "I'm Mohideen Adil, an engineering-driven developer who turns complex technical challenges into high-speed web products. I manage the entire stack with a focus on clean, reusable code and seamless performance. I excel in Next.js and full-stack architecture, always delivering modern solutions that actually solve problems for every user.",
    "As the founder of Rune, I manage platforms like Rune AI and Rune Hub. Building a startup ecosystem has taught me how to ship products that scale.",
    "My code is built to last, helping your startup reach the next level !",
  ],
  ctaText: "Dive in deeper",
  ctaLink: "#contact",
};

export const aboutCarousel = [
  { src: asset("/images/webp/EAT.webp"), alt: "Food and dining experiences", title: "I Eat" },
  { src: asset("/images/webp/TRAVEL.webp"), alt: "Travel and exploration adventures", title: "I Travel" },
  { src: asset("/images/webp/CODE.webp"), alt: "Coding and development passion", title: "I Code" },
];

/* ------------------------------ bento ------------------------------------- */

export const philosophyItems = [
  {
    label: "Motion",
    title: "Micro-interactions",
    description: "Subtle movement that confirms intent — never distracting.",
  },
  {
    label: "Type",
    title: "Typography",
    description: "Clean hierarchy and rhythm for effortless scanning.",
  },
  {
    label: "Feedback",
    title: "Responsiveness",
    description: "Every hover, click, and focus gets a crisp response.",
  },
  {
    label: "Craft",
    title: "Attention to detail",
    description: "Polish lives in the edges: spacing, timing, and states.",
  },
];

export const globeLocations = [
  { key: "india", label: "India", lat: 28.6139, lng: 77.209 },
  { key: "uae", label: "UAE", lat: 25.2048, lng: 55.2708 },
];

/* ---------------------------- livetouch ----------------------------------- */

export const curtainsIntro = {
  eyebrow: "Behind the Curtains",
  headingPlain: "Decoding logic",
  headingAccent: "&& the lyrics",
};

/* ------------------------------- footer ----------------------------------- */

export const footerIntro = {
  headingTop: "Let's create",
  headingBottom: "something real.",
  signature: "Mohideen Adil",
  blurb:
    "Building digital experiences that matter, one line of code at a time. Crafting interfaces that feel alive, solving problems that make a difference, and turning ideas into reality. Every pixel has a purpose. Every interaction tells a story.",
};

export const footerColumns: { title: string; links: { name: string; href: string }[] }[] = [
  {
    title: "General",
    links: [
      { name: "Home", href: "#top" },
      { name: "Blogs", href: "#contact" },
      { name: "Gallery", href: "#designs" },
      { name: "Uses", href: "#skills" },
    ],
  },
  {
    title: "About",
    links: [
      { name: "About Me", href: "#about" },
      { name: "Projects", href: "#work" },
      { name: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Startup",
    links: [
      { name: "Rune", href: "https://rune.codes" },
      { name: "RuneHub", href: "https://rune.codes/hub" },
      { name: "RuneLearn", href: "https://rune.codes/learn" },
      { name: "RuneCareer", href: "https://rune.codes/career" },
      { name: "RuneAI", href: "https://ai.rune.codes" },
    ],
  },
  {
    title: "Products",
    links: [
      { name: "Wensity", href: "https://wensity.com" },
      { name: "Wensity UI", href: "https://ui.wensity.com" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "#guestbook" },
      { name: "Terms & Conditions", href: "#guestbook" },
    ],
  },
];
