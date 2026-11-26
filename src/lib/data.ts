/* ==========================================================================
 *  PORTFOLIO CONTENT — EDIT THIS FILE ONLY
 *  Every section of the site reads from here. Swap the sample values with
 *  your own name, projects, skills, testimonials and links and the whole
 *  site updates automatically. (Sample persona used for the demo.)
 * ========================================================================== */

export const profile = {
  name: "Arjun Mehta",
  firstName: "Arjun",
  role: "Full Stack Dev, & Designer",
  roleShort: "Full Stack Dev & Designer",
  // hero: small tracked line + big serif italic line
  taglineSmall: "I design and build products that",
  taglineSerif: "deliver real impact.",
  availability: "Open to freelance & full-time",
  location: "Bengaluru,",
  locationCountry: "INDIA",
  email: "hello@arjunmehta.dev",
  bio: "Full Stack Developer from Bengaluru. I build websites, mobile apps, and practical AI tools — from the first brief to the deployed product.",
};

/* Dock nav: four primary pills + a More mega-dropdown. */
export const nav = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Voices", href: "#voices" },
];

export const navMore = [
  { label: "Contact", note: "Say hello", href: "#contact" },
  { label: "GitHub", note: "Code & projects", href: "https://github.com/yourname" },
  { label: "WhatsApp", note: "Quick chat", href: "https://wa.me/910000000000" },
];

/* ------------------------- showcase (VENTURE) ----------------------------- */

export interface ShowcaseProject {
  name: string;
  status: string;
  accent: string; // dash + check color
  thumb: [string, string]; // gradient pair for the generated mock screen
  glyph: string; // glyph shown on the mock screen
  description: string;
  bullets: string[];
  tags: string[];
  href?: string;
}

export const showcase: ShowcaseProject[] = [
  {
    name: "Nimbus Dashboard",
    status: "Published",
    accent: "#dc2626",
    thumb: ["#101418", "#1f2937"],
    glyph: "N",
    description:
      "Nimbus is a real-time analytics workspace for small teams — dashboards, alerts, and reports in one calm, fast surface. Built for teams that want numbers without the noise.",
    bullets: [
      "Live dashboards with sub-second chart updates over WebSockets",
      "Role-based workspaces with granular, per-view permissions",
      "Scheduled reports that land in Slack and email automatically",
    ],
    tags: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Postgres", "Redis"],
    href: "#",
  },
  {
    name: "InsightBoard AI",
    status: "Competition build",
    accent: "#dc2626",
    thumb: ["#0d0a14", "#312e81"],
    glyph: "I",
    description:
      "InsightBoard AI turns messy documents into decision-ready summaries. A RAG pipeline with citations keeps every claim traceable, and the whole thing won its hackathon bracket.",
    bullets: [
      "Retrieval-augmented answers with inline citations to source pages",
      "Streaming responses with token-level latency under 300ms",
      "Document library with OCR, chunking, and semantic search",
    ],
    tags: ["Next.js", "LangChain", "FastAPI", "Postgres", "Framer Motion"],
    href: "#",
  },
  {
    name: "Fluxmart Store",
    status: "Published",
    accent: "#2563eb",
    thumb: ["#0a1020", "#1e3a8a"],
    glyph: "F",
    description:
      "Fluxmart is a headless commerce storefront with a checkout that converts. Sub-second page loads, optimistic cart updates, and payments that just work.",
    bullets: [
      "Edge-rendered catalogue with instant search and faceted filters",
      "One-page checkout with Stripe, UPI, and wallet support",
      "Admin panel for inventory, orders, and discount rules",
    ],
    tags: ["Next.js", "Stripe", "Postgres", "Vercel", "TypeScript"],
    href: "#",
  },
  {
    name: "Cafe Aroma",
    status: "Client work",
    accent: "#dc2626",
    thumb: ["#140d06", "#7c2d12"],
    glyph: "C",
    description:
      "A warm, editorial site for a specialty coffee roaster — menu, story, and online ordering. Built with the owner, not just for them, so updates take minutes.",
    bullets: [
      "CMS-driven menu that the staff updates from their phones",
      "Ordering flow with pickup slots and WhatsApp confirmation",
      "Lighthouse 98+ across the board on 3G hardware",
    ],
    tags: ["Next.js", "Prisma", "Cloudinary", "Tailwind CSS"],
    href: "#",
  },
  {
    name: "FitTrack Mobile",
    status: "In progress",
    accent: "#ea580c",
    thumb: ["#0c1210", "#365314"],
    glyph: "W",
    description:
      "FitTrack is an offline-first training companion — log lifts anywhere, sync later. Charts that actually motivate, not decorate.",
    bullets: [
      "Offline-first storage with conflict-free background sync",
      "Personal-record detection with plate-math calculator",
      "Weekly trends rendered with custom canvas charts",
    ],
    tags: ["Flutter", "Firebase", "Riverpod", "Charts"],
    href: "#",
  },
  {
    name: "AgroSense Assist",
    status: "Competition build",
    accent: "#dc2626",
    thumb: ["#0a1208", "#14532d"],
    glyph: "A",
    description:
      "AgroSense pairs low-cost sensors with an AI assistant so small-hold farmers get irrigation and disease alerts in plain language, over SMS. Runner-up at CodeStorm 2026.",
    bullets: [
      "Sensor pipeline with anomaly detection for moisture and pH",
      "Multilingual assistant over SMS with zero-app onboarding",
      "Field dashboard tuned for patchy rural connectivity",
    ],
    tags: ["Next.js", "Gemini", "Twilio", "FastAPI"],
    href: "#",
  },
];

/* ------------------------------ skillset ---------------------------------- */

export const skillset: { name: string; hue: string; icon?: string }[] = [
  { name: "ReactJS", hue: "#61DAFB", icon: "react" },
  { name: "NextJS", hue: "#ffffff", icon: "nextjs" },
  { name: "TypeScript", hue: "#3178C6", icon: "typescript" },
  { name: "Tailwind CSS", hue: "#38BDF8", icon: "tailwind" },
  { name: "Motion", hue: "#0055FF", icon: "framer" },
  { name: "Framer Motion", hue: "#0055FF", icon: "framer" },
  { name: "GSAP", hue: "#88CE02", icon: "gsap" },
  { name: "Three.js", hue: "#ffffff", icon: "three" },
  { name: "NodeJS", hue: "#5FA04E", icon: "nodejs" },
  { name: "ExpressJS", hue: "#a3a3a3", icon: "express" },
  { name: "FastAPI", hue: "#009688", icon: "fastapi" },
  { name: "PostgreSQL", hue: "#4169E1", icon: "postgres" },
  { name: "MongoDB", hue: "#47A248", icon: "mongodb" },
  { name: "Prisma", hue: "#a3a3a3", icon: "prisma" },
  { name: "Redis", hue: "#FF4438", icon: "redis" },
  { name: "LangChain", hue: "#22c55e", icon: "langchain" },
  { name: "Gemini", hue: "#3b82f6", icon: "gemini" },
  { name: "Claude", hue: "#D97757", icon: "anthropic" },
  { name: "Zod", hue: "#3E67B1", icon: "zod" },
  { name: "Flutter", hue: "#02569B", icon: "flutter" },
  { name: "Docker", hue: "#2496ED", icon: "docker" },
  { name: "Git", hue: "#F05032", icon: "git" },
  { name: "GitHub", hue: "#ffffff", icon: "github" },
  { name: "Vercel", hue: "#ffffff", icon: "vercel" },
  { name: "AWS", hue: "#eab308", icon: "aws" },
  { name: "Linux", hue: "#FCC624", icon: "linux" },
];

export const skillsIntro = {
  eyebrow: "MY SKILLSET",
  headingPlain: "The Magic",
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

/* -------------------------------- voices ---------------------------------- */

export interface Voice {
  quote: string;
  name: string;
  role: string;
  hue: string;
}

export const voicesIntro = {
  eyebrow: "WHAT OTHERS SAY",
  headingPlain: "The Voices",
  headingAccent: "Behind",
};

export const voices: Voice[] = [
  {
    quote:
      "Arjun shipped our storefront in five weeks and it genuinely converts. The checkout he built pays for itself every single month.",
    name: "Priya Raghavan",
    role: "Founder, Fluxmart",
    hue: "#3b82f6",
  },
  {
    quote:
      "He treats motion like a craft — nothing bounces for the sake of it, and the site still feels alive. Clients notice it before they can name it.",
    name: "Dhruv Anand",
    role: "Design Lead, Studio North",
    hue: "#ff00cc",
  },
  {
    quote:
      "The AI summary tool he prototyped at HackSprint became our product. Same architecture, same care — judges and users agreed.",
    name: "Kavya Shetty",
    role: "CTO, InsightBoard",
    hue: "#22c55e",
  },
  {
    quote:
      "Deadlines held, code was clean, and when the scope grew he told us the trade-offs instead of pretending. Rare combination.",
    name: "Rohit Iyer",
    role: "Owner, Cafe Aroma",
    hue: "#ff8000",
  },
];

/* ------------------------------- contact ---------------------------------- */

export const socials = [
  { label: "GitHub", href: "https://github.com/yourname", icon: "github" as const, hover: "hover:text-green-600 dark:hover:text-green-500" },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourname", icon: "linkedin" as const, hover: "hover:text-[#0A66C2]" },
  { label: "Instagram", href: "https://instagram.com/yourname", icon: "instagram" as const, hover: "hover:text-[#E4405F]" },
  { label: "WhatsApp", href: "https://wa.me/910000000000", icon: "whatsapp" as const, hover: "hover:text-[#25D366]" },
];

export const contactIntro = {
  eyebrow: "GET IN TOUCH",
  headingPlain: "Let's build",
  headingAccent: "something real.",
  note: "Project enquiries · India & worldwide",
};

/* footer link columns (the white rounded card) */
export const footerColumns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Pages",
    links: [
      { label: "Home", href: "#top" },
      { label: "Work", href: "#work" },
      { label: "Skills", href: "#skills" },
      { label: "Voices", href: "#voices" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Email", href: "mailto:hello@arjunmehta.dev" },
      { label: "WhatsApp", href: "https://wa.me/910000000000" },
      { label: "Book a Call", href: "mailto:hello@arjunmehta.dev" },
    ],
  },
  {
    title: "Socials",
    links: [
      { label: "GitHub", href: "https://github.com/yourname" },
      { label: "LinkedIn", href: "https://linkedin.com/in/yourname" },
      { label: "Instagram", href: "https://instagram.com/yourname" },
    ],
  },
];
