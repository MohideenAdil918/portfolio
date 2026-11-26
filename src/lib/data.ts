/* ==========================================================================
 *  PORTFOLIO CONTENT — EDIT THIS FILE ONLY
 *  Every section of the site reads from here. Swap the sample values with
 *  your own name, projects, skills, testimonials and links and the whole
 *  site updates automatically. (Sample persona used for the demo.)
 * ========================================================================== */

export const profile = {
  name: "Arjun Mehta",
  firstName: "Arjun",
  role: "Full Stack Dev & Designer",
  // hero: small tracked line + big serif italic line (parthh.in pattern)
  taglineSmall: "I design and build products that",
  taglineSerif: "deliver real impact.",
  availability: "Open to freelance & full-time",
  location: "Bengaluru, India",
  email: "hello@arjunmehta.dev",
  bio: "Full Stack Developer from Bengaluru. I build websites, mobile apps, and practical AI tools — from the first brief to the deployed product.",
};

export const nav = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Honors", href: "#honors" },
];

export const navMore = [
  { label: "Journey", href: "#journey" },
  { label: "Voices", href: "#voices" },
  { label: "Contact", href: "#contact" },
];

export const stats = {
  projects: 12,
  podiums: 4,
  clients: 6,
};

/* ------------------------- showcase (VENTURE) ----------------------------- */

export interface ShowcaseProject {
  name: string;
  status: string;
  accent: string; // status text color
  thumb: [string, string]; // gradient pair for the generated mock screenshot
  glyph: string; // glyph shown on the mock screenshot
  description: string;
  bullets: string[];
  tags: string[];
  href?: string;
}

export const showcase: ShowcaseProject[] = [
  {
    name: "Nimbus Dashboard",
    status: "Published",
    accent: "#22c55e",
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
    accent: "#ff00cc",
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
    accent: "#3b82f6",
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
    accent: "#ff8000",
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
    accent: "#eab308",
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
    accent: "#22c55e",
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

/* ----------------------------- showreel deck ------------------------------ */

export interface DeckCard {
  glyph: string;
  name: string;
  from: string;
  to: string;
}

export const deckCards: DeckCard[] = [
  { glyph: "N", name: "Nimbus", from: "#1f2937", to: "#0ea5e9" },
  { glyph: "I", name: "InsightBoard", from: "#312e81", to: "#ff00cc" },
  { glyph: "F", name: "Fluxmart", from: "#1e3a8a", to: "#3b82f6" },
  { glyph: "C", name: "Cafe Aroma", from: "#7c2d12", to: "#ff8000" },
  { glyph: "W", name: "FitTrack", from: "#365314", to: "#84cc16" },
  { glyph: "A", name: "AgroSense", from: "#14532d", to: "#22c55e" },
  { glyph: "P", name: "PulseChat", from: "#4c1d95", to: "#a855f7" },
  { glyph: "T", name: "TaskForge", from: "#713f12", to: "#eab308" },
  { glyph: "S", name: "Petals", from: "#831843", to: "#f472b6" },
  { glyph: "L", name: "Lumen", from: "#1c1917", to: "#78716c" },
];

/* ------------------------------ skillset ---------------------------------- */

export interface SkillChip {
  name: string;
  hue: string; // dot color
}

export const skillset: SkillChip[] = [
  { name: "ReactJS", hue: "#22d3ee" },
  { name: "NextJS", hue: "#ffffff" },
  { name: "TypeScript", hue: "#3b82f6" },
  { name: "Tailwind CSS", hue: "#22d3ee" },
  { name: "Motion", hue: "#ff00cc" },
  { name: "Framer Motion", hue: "#ff00cc" },
  { name: "GSAP", hue: "#84cc16" },
  { name: "Three.js", hue: "#ffffff" },
  { name: "NodeJS", hue: "#84cc16" },
  { name: "ExpressJS", hue: "#a3a3a3" },
  { name: "FastAPI", hue: "#22d3ee" },
  { name: "PostgreSQL", hue: "#3b82f6" },
  { name: "MongoDB", hue: "#84cc16" },
  { name: "Prisma", hue: "#a3a3a3" },
  { name: "Redis", hue: "#ef4444" },
  { name: "LangChain", hue: "#22c55e" },
  { name: "Gemini", hue: "#3b82f6" },
  { name: "Claude", hue: "#eab308" },
  { name: "Zustand", hue: "#ffffff" },
  { name: "Zod", hue: "#a855f7" },
  { name: "Flutter", hue: "#22d3ee" },
  { name: "Docker", hue: "#3b82f6" },
  { name: "Git", hue: "#ff8000" },
  { name: "Vercel", hue: "#ffffff" },
  { name: "AWS", hue: "#eab308" },
];

export const skillsIntro = {
  eyebrow: "MY SKILLSET",
  headingPlain: "The Magic",
  headingAccent: "Behind",
  body: "React and Next.js in front, Node and FastAPI behind, Postgres and cloud underneath. On the AI side I integrate and orchestrate models — I don't train them.",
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

/* ------------------------------- journey ---------------------------------- */

export const journeySteps = [
  {
    n: "1",
    title: "Define",
    note: "Understand the problem, the people, and the scope.",
  },
  {
    n: "2",
    title: "Design",
    note: "Plan the interface, data, and architecture.",
  },
  {
    n: "3",
    title: "Build",
    note: "Use AI to implement the plan, then work through the code.",
  },
  {
    n: "4",
    title: "Review",
    note: "Read the code, test the behavior, and resolve issues.",
  },
  {
    n: "5",
    title: "Launch",
    note: "Deploy, connect the domain, and check the live build.",
  },
];

export const toolbox = [
  { name: "Claude Code", note: "repo-level work" },
  { name: "Cursor", note: "dense specs" },
  { name: "Codex", note: "second opinion" },
  { name: "v0", note: "parallel work" },
  { name: "ChatGPT", note: "research & docs" },
];

export const journeyIntro = {
  eyebrow: "THE JOURNEY",
  headingPlain: "How I",
  headingAccent: "work.",
};

/* -------------------------------- honors ---------------------------------- */

export interface Honor {
  rank: string;
  first: boolean; // warm gradient rank treatment
  date: string;
  event: string;
  venue: string;
  project: string;
  stamp: string;
  extra?: string;
}

export const honorsIntro = {
  eyebrow: "RECOGNITION",
  headingPlain: "Podium",
  headingAccent: "finishes.",
};

export const honors: Honor[] = [
  {
    rank: "1st",
    first: true,
    date: "Mar 2025",
    event: "HACKSPRINT 2025",
    venue: "PES University, Bengaluru",
    project: "InsightBoard AI",
    stamp: "Winner",
    extra: "First project ever built",
  },
  {
    rank: "2nd",
    first: false,
    date: "Aug 2025",
    event: "BUILDFEST 2K25 — Innovation Pitch",
    venue: "RVCE, Bengaluru",
    project: "Offline study-group app pitch",
    stamp: "Runner-up",
  },
  {
    rank: "2nd",
    first: false,
    date: "Feb 2026",
    event: "CODESTORM 2026",
    venue: "BMSCE, Bengaluru",
    project: "AgroSense Assist",
    stamp: "Runner-up",
    extra: "₹10,000 prize",
  },
  {
    rank: "1st",
    first: true,
    date: "Mar 2026",
    event: "Cybernathon '26",
    venue: "Dayananda Sagar, Bengaluru",
    project: "SentinelWatch",
    stamp: "Winner",
  },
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
  { label: "GitHub", href: "https://github.com/yourname", icon: "github" as const },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourname", icon: "linkedin" as const },
  { label: "Instagram", href: "https://instagram.com/yourname", icon: "instagram" as const },
  { label: "WhatsApp", href: "https://wa.me/910000000000", icon: "whatsapp" as const },
];

export const contactIntro = {
  eyebrow: "GET IN TOUCH",
  headingPlain: "Let's build",
  headingAccent: "something.",
  note: "Project enquiries · India & worldwide",
};
