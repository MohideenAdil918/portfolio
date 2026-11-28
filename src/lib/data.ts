/* ==========================================================================
 *  PORTFOLIO CONTENT — EDIT THIS FILE ONLY
 *  Every section of the site reads from here. Swap the sample values with
 *  your own name, projects, skills, testimonials and links and the whole
 *  site updates automatically. (Sample persona used for the demo.)
 * ========================================================================== */

export const profile = {
  name: "Arjun Mehta",
  firstName: "Arjun",
  role: "Full Stack Dev,",
  roleSuffix: "& DESIGNER",
  // browser-tab / OpenGraph title form (no trailing comma, title case)
  titleRole: "Full Stack Dev & Designer",
  // hero: small tracked line + big serif italic line
  taglineSmall: "I design and build products that",
  taglineSerif: "deliver real impact.",
  availability: "Available for work",
  location: "Bengaluru,",
  locationCountry: "INDIA",
  locationShort: "Bengaluru, IN",
  email: "hello@arjunmehta.dev",
  bio: "Full Stack Developer from Bengaluru. I build websites, mobile apps, and practical AI tools — from the first brief to the deployed product.",
  eyebrowRole: "Creative Engineer",
  eyebrowTagline: "Building the Future",
};

/* Pill nav — mirrors parthh.in's [Home About Work …] pill rhythm.
   Four primary pills + a More mega-dropdown (Labs card + rows) +
   divider + theme toggle + Book a Call, all inside one dark pill. */
export const nav = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Blogs", href: "#contact" },
];

export const navMore = [
  { label: "Links", sub: "Socials & Profiles", href: "#contact" },
  { label: "Uses", sub: "My gear & software", href: "#skills" },
  { label: "Guestbook", sub: "Sign my wall", href: "#voices" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/arjunmehta", hover: "#22c55e" },
  { label: "LinkedIn", href: "https://linkedin.com/in/arjunmehta", hover: "#0A66C2" },
  { label: "X", href: "https://x.com/arjunmehta", hover: "#1DA1F2" },
  { label: "Instagram", href: "https://instagram.com/arjun.mehta", hover: "#E4405F" },
];

/* ------------------------- showcase (VENTURE) ----------------------------- */

export interface ShowcaseProject {
  id: string;
  name: string;
  url: string;
  screen: "dashboard" | "chat" | "store" | "menu" | "mobile" | "field";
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

export const showcase: ShowcaseProject[] = [
  {
    id: "nimbus",
    name: "Nimbus",
    url: "#",
    screen: "dashboard",
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(41, 50, 203) 49.9%, rgb(41, 50, 203) 81.7%, rgb(121, 128, 255) 99.88%, rgb(249, 215, 147) 113.5%)",
    textColor: "text-blue-300",
    shadow: "shadow-[0_0_30px_#2932CB]",
    headerText:
      "Real-time analytics workspace with live dashboards, alerts, and reports in one calm surface.",
    color: "blue",
    description:
      "Nimbus is a real-time analytics workspace for small teams — dashboards, alerts, and scheduled reports in one fast surface. Built for teams that want numbers without the noise.",
    features: [
      "Live dashboards with sub-second chart updates over WebSockets",
      "Role-based workspaces with granular, per-view permissions",
      "Scheduled reports that land in Slack and email automatically",
    ],
    tech: [
      { name: "NextJS", icon: "nextjs_icon_dark" },
      { name: "TypeScript", icon: "typescript" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Redis", icon: "nodejs" },
    ],
  },
  {
    id: "insightboard",
    name: "InsightBoard AI",
    url: "#",
    screen: "chat",
    imageFit: "contain",
    gradient:
      "linear-gradient(10deg, rgb(88, 28, 135) 49.9%, rgb(88, 28, 135) 81.7%, rgb(168, 85, 247) 99.88%, rgb(233, 213, 255) 113.5%)",
    textColor: "text-purple-200",
    shadow: "shadow-[0_0_30px_#7E22CE]",
    headerText:
      "RAG-powered document intelligence with citations, streaming answers, and semantic search.",
    color: "purple",
    description:
      "InsightBoard AI turns messy documents into decision-ready summaries. A RAG pipeline with citations keeps every claim traceable — the whole thing won its hackathon bracket.",
    features: [
      "Retrieval-augmented answers with inline citations to source pages",
      "Streaming responses with token-level latency under 300ms",
      "Document library with OCR, chunking, and semantic search",
    ],
    tech: [
      { name: "NextJS", icon: "nextjs_icon_dark" },
      { name: "Motion", icon: "Motion_dark" },
      { name: "FastAPI", icon: "Express.js_dark" },
      { name: "PostgreSQL", icon: "postgresql" },
    ],
  },
  {
    id: "fluxmart",
    name: "Fluxmart Store",
    url: "#",
    screen: "store",
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(19, 78, 74) 49.9%, rgb(19, 78, 74) 81.7%, rgb(45, 212, 191) 99.88%, rgb(204, 251, 241) 113.5%)",
    textColor: "text-teal-200",
    shadow: "shadow-[0_0_30px_#134E4A]",
    headerText:
      "Headless commerce storefront with a one-page checkout that actually converts.",
    color: "green",
    description:
      "Fluxmart is a headless commerce storefront with a checkout that converts. Sub-second page loads, optimistic cart updates, and payments that just work.",
    features: [
      "Edge-rendered catalogue with instant search and faceted filters",
      "One-page checkout with Stripe, UPI, and wallet support",
      "Admin panel for inventory, orders, and discount rules",
    ],
    tech: [
      { name: "NextJS", icon: "nextjs_icon_dark" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Stripe", icon: "zod" },
      { name: "Vercel", icon: "Vercel_dark" },
    ],
  },
  {
    id: "cafe",
    name: "Cafe Aroma",
    url: "#",
    screen: "menu",
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(136, 19, 55) 49.9%, rgb(136, 19, 55) 81.7%, rgb(190, 24, 93) 99.88%, rgb(251, 207, 232) 113.5%)",
    textColor: "text-rose-200",
    shadow: "shadow-[0_0_30px_#9F1239]",
    headerText:
      "Editorial site for a specialty coffee roaster — menu, story, and online ordering.",
    color: "red",
    description:
      "A warm, editorial site for a specialty coffee roaster — menu, story, and online ordering. Built with the owner, not just for them, so updates take minutes.",
    features: [
      "CMS-driven menu that the staff updates from their phones",
      "Ordering flow with pickup slots and WhatsApp confirmation",
      "Lighthouse 98+ across the board on 3G hardware",
    ],
    tech: [
      { name: "NextJS", icon: "nextjs_icon_dark" },
      { name: "Prisma", icon: "Prisma_dark" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    id: "fittrack",
    name: "FitTrack",
    url: "#",
    screen: "mobile",
    imageFit: "fill",
    gradient:
      "linear-gradient(12deg, rgb(63, 63, 70) 49.9%, rgb(63, 63, 70) 81.7%, rgb(113, 113, 122) 99.88%, rgb(250, 250, 250) 113.5%)",
    textColor: "text-zinc-200",
    shadow: "shadow-[0_0_30px_#71717A]",
    headerText:
      "Offline-first training companion — log lifts anywhere, sync later, see trends.",
    color: "neutral",
    description:
      "FitTrack is an offline-first training companion — log lifts anywhere, sync later. Charts that actually motivate, not decorate.",
    features: [
      "Offline-first storage with conflict-free background sync",
      "Personal-record detection with plate-math calculator",
      "Weekly trends rendered with custom canvas charts",
    ],
    tech: [
      { name: "Flutter", icon: "expo" },
      { name: "Firebase", icon: "bun" },
      { name: "TypeScript", icon: "typescript" },
    ],
  },
  {
    id: "agrosense",
    name: "AgroSense",
    url: "#",
    screen: "field",
    imageFit: "cover",
    gradient:
      "linear-gradient(10deg, rgb(22, 101, 52) 49.9%, rgb(22, 101, 52) 81.7%, rgb(74, 222, 128) 99.88%, rgb(254, 249, 195) 113.5%)",
    textColor: "text-green-200",
    shadow: "shadow-[0_0_30px_#166534]",
    headerText:
      "Sensor pipeline + AI assistant delivering irrigation and disease alerts over SMS.",
    color: "green",
    description:
      "AgroSense pairs low-cost sensors with an AI assistant so small-hold farmers get irrigation and disease alerts in plain language, over SMS. Runner-up at CodeStorm 2026.",
    features: [
      "Sensor pipeline with anomaly detection for moisture and pH",
      "Multilingual assistant over SMS with zero-app onboarding",
      "Field dashboard tuned for patchy rural connectivity",
    ],
    tech: [
      { name: "NextJS", icon: "nextjs_icon_dark" },
      { name: "Gemini", icon: "Sanity_dark" },
      { name: "FastAPI", icon: "Express.js_dark" },
      { name: "Docker", icon: "docker" },
    ],
  },
];

/* ------------------------------ skillset ---------------------------------- */

export const skillset: { name: string; icon: string; variant?: "light" | "invert" | "invertDark" }[] = [
  { name: "ReactJS", icon: "React_dark", variant: "light" },
  { name: "NextJS", icon: "nextjs_icon_dark", variant: "invert" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Motion", icon: "Motion_dark", variant: "light" },
  { name: "Sanity", icon: "Sanity_dark", variant: "light" },
  { name: "Contentful", icon: "contentful", variant: "invertDark" },
  { name: "NodeJS", icon: "nodejs" },
  { name: "ExpressJS", icon: "Express.js_dark", variant: "light" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MongoDB", icon: "MongoDB_dark", variant: "light" },
  { name: "Prisma", icon: "Prisma_dark", variant: "light" },
  { name: "Zustand", icon: "zustand-original" },
  { name: "Zod", icon: "zod" },
  { name: "pnpm", icon: "Pnpm_dark", variant: "light" },
  { name: "Bun", icon: "bun" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "GitHub_dark", variant: "light" },
  { name: "Vercel", icon: "Vercel_dark", variant: "light" },
  { name: "AWS", icon: "Amazon Web Services_dark", variant: "light" },
  { name: "Docker", icon: "docker" },
  { name: "Expo", icon: "expo", variant: "invertDark" },
  { name: "Clerk", icon: "Clerk_dark", variant: "light" },
  { name: "Linux", icon: "linux" },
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
    "I'm Arjun Mehta, a full-stack developer who turns complex technical challenges into high-speed web products. I manage the entire stack with a focus on clean, reusable code and seamless performance — from the first brief to the deployed product.",
    "As the builder of Fluxmart and InsightBoard, I ship products end-to-end: storefronts that convert, AI tools people actually use, and dashboards that stay calm under load.",
    "My code is built to last, helping your product reach the next level!",
  ],
  ctaText: "Dive in deeper",
  ctaLink: "#contact",
};

export const aboutCarousel = [
  { title: "I Eat", icon: "utensils", from: "#7c2d12", to: "#f59e0b" },
  { title: "I Travel", icon: "plane", from: "#0e7490", to: "#67e8f9" },
  { title: "I Code", icon: "code", from: "#1e1b4b", to: "#818cf8" },
];

/* ------------------------------- voices ----------------------------------- */

export interface Voice {
  content: string;
  author: string;
  position: string;
  logo: "trend" | "info" | "layers" | "google" | "amazon" | "microsoft" | "meta";
}

export const voicesIntro = {
  eyebrow: "WHAT OTHERS SAY",
  headingPlain: "The Voices ",
  headingAccent: "Behind",
};

export const voices: Voice[] = [
  {
    content:
      "Arjun's attention to detail and focus on smooth interfaces helped refine our product significantly. His frontend skills stand out clearly.",
    author: "Priya Raghavan",
    position: "Founder, Fluxmart",
    logo: "trend",
  },
  {
    content:
      "Working with Arjun has been genuinely positive. He brings strong full-stack knowledge and a fresh perspective to every problem, making collaboration smooth.",
    author: "Dhruv Anand",
    position: "Design Lead, Studio North",
    logo: "info",
  },
  {
    content:
      "Arjun contributed solid improvements through structured thinking and clear communication. He's someone you can rely on when building quality interfaces.",
    author: "Kavya Shetty",
    position: "CTO, InsightBoard",
    logo: "layers",
  },
  {
    content:
      "Arjun stands out as a reliable contributor. His clean code and user-friendly interfaces consistently add value with dependable initiative.",
    author: "Rohit Iyer",
    position: "Owner, Cafe Aroma",
    logo: "google",
  },
  {
    content:
      "Arjun is a great developer who understood our needs and improved things effectively. His attention to detail made collaboration comfortable.",
    author: "Meera Krishnan",
    position: "PM, Retail Platform",
    logo: "amazon",
  },
  {
    content:
      "Arjun brings balanced technical understanding and practical thinking. His full-stack knowledge simplified complex ideas into usable, elegant interfaces.",
    author: "Vikram Shah",
    position: "Senior Developer, Fintech",
    logo: "microsoft",
  },
  {
    content:
      "I've worked with Arjun on challenging tasks. His structured, calm approach and grasp of frontend concepts helps move work forward efficiently.",
    author: "Sara Thomas",
    position: "Engineering Manager, SaaS",
    logo: "meta",
  },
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
  { key: "uk", label: "UK", lat: 55.3781, lng: -3.436 },
  { key: "india", label: "India", lat: 20.5937, lng: 78.9629 },
  { key: "usa", label: "USA", lat: 37.0902, lng: -95.7129 },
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
  signature: "Arjun Mehta",
  blurb:
    "Building digital experiences that matter, one line of code at a time. Crafting interfaces that feel alive, solving problems that make a difference, and turning ideas into reality. Every pixel has a purpose. Every interaction tells a story.",
};

export const footerColumns: { title: string; links: { name: string; href: string }[] }[] = [
  {
    title: "General",
    links: [
      { name: "Home", href: "#top" },
      { name: "Work", href: "#work" },
      { name: "Skills", href: "#skills" },
      { name: "Voices", href: "#voices" },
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
      { name: "Fluxmart", href: "#" },
      { name: "Fluxmart Admin", href: "#" },
      { name: "InsightBoard", href: "#" },
    ],
  },
  {
    title: "Products",
    links: [
      { name: "Nimbus", href: "#" },
      { name: "FitTrack", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms & Conditions", href: "#" },
    ],
  },
];
