/* ==========================================================================
 *  PORTFOLIO CONTENT — 1:1 with https://parthh.in/
 * ========================================================================== */

import { asset } from "@/lib/asset";
import { designs } from "@/lib/designs";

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
  { label: "Work", href: "#designs" },
  { label: "Designs", href: "/designs" },
  { label: "Blog", href: "/blog" },
];

export const navMore = [
  { label: "Links", sub: "Socials & Profiles", href: "#guestbook" },
  { label: "Uses", sub: "My gear & software", href: "#about" },
  { label: "Gallery", sub: "Web & app designs", href: "#designs" },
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
  headingPlain: "One expert.",
  headingAccent: "Every detail.",
  paragraph:
    "I'm Mohideen Adil, an engineering-driven developer who turns complex challenges into fast, modern web products, with Next.js and full-stack architecture at the core and clean, reusable code built for performance. I design the interface, build the front end and develop the backend behind it, so nothing gets lost between a designer, a developer and an account manager. There is only me.",
  points: [
    "You talk directly to the person building your product, from the first call to launch.",
    "You see working progress early, not just mock-ups and promises.",
    "You get a clear scope, handover and support plan before anything goes live.",
  ] as string[],
  stack: [
    "NextJS", "ReactJS", "TypeScript", "Vite", "Tailwind CSS", "GSAP", "Motion", "Three.js", "Prisma", "Zod",
    "PostgreSQL", "Python", "Sanity", "Contentful", "NodeJS", "ExpressJS", "MongoDB", "Zustand", "pnpm", "Bun",
    "Git", "GitHub", "Vercel", "AWS", "Docker", "Expo", "Clerk", "Linux",
  ] as string[],
  ctaText: "Dive in deeper",
  ctaLink: "#guestbook",
};

/** Three different app screens (Padelo, Homora, Trimly), reused from the designs gallery. */
export const aboutCarousel = (["padelo", "homora", "trimly"] as const).map((slug) => {
  const d = designs.find((x) => x.slug === slug)!;
  return { src: d.image, alt: `${d.name} app screen: ${d.tagline}`, title: d.name };
});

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

/* ------------------------------- footer ----------------------------------- */

export const footerIntro = {
  headingTop: "Let's create",
  headingBottom: "something real.",
  signature: "Mohideen Adil",
  contactBlurb:
    "Open to freelance projects, contract roles and collaborations. WhatsApp gets the fastest reply.",
  whatsappMessage: "Hi, I found your portfolio and I'd like to talk.",
  blurb:
    "Building digital experiences that matter, one line of code at a time. Crafting interfaces that feel alive, solving problems that make a difference, and turning ideas into reality. Every pixel has a purpose. Every interaction tells a story.",
};

export const footerColumns: { title: string; links: { name: string; href: string }[] }[] = [
  {
    title: "General",
    links: [
      { name: "Home", href: "#top" },
      { name: "Website Designs", href: "/designs" },
      { name: "Gallery", href: "#designs" },
      { name: "Uses", href: "#about" },
    ],
  },
  {
    title: "About",
    links: [
      { name: "About Me", href: "#about" },
      { name: "Projects", href: "#designs" },
      { name: "Contact", href: "#guestbook" },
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

/* ------------------------------- coverage --------------------------------- */

export const coverage: {
  eyebrow: string;
  headingPlain: string;
  headingAccent: string;
  intro: string;
  /* pin and label.x/y are in the 640x460 map viewBox; labels are fanned out with leader lines. */
  regions: { name: string; key: string; pin: { x: number; y: number }; label: { x: number; y: number; anchor: "start" | "end" } }[];
  worldwide: string[];
} = {
  eyebrow: "Coverage",
  headingPlain: "Every Emirate.",
  headingAccent: "And far beyond.",
  intro:
    "Based in Dubai, I build websites, apps and business software for teams in all seven emirates, and work with clients in India and around the world remotely.",
  regions: [
    { name: "Abu Dhabi", key: "abu-dhabi", pin: { x: 363.5, y: 223.8 }, label: { x: 345, y: 229, anchor: "end" } },
    { name: "Dubai", key: "dubai", pin: { x: 460, y: 134.4 }, label: { x: 440, y: 160, anchor: "end" } },
    { name: "Sharjah", key: "sharjah", pin: { x: 476.3, y: 117.5 }, label: { x: 446, y: 134, anchor: "end" } },
    { name: "Ajman", key: "ajman", pin: { x: 478.8, y: 110 }, label: { x: 450, y: 108, anchor: "end" } },
    { name: "Umm Al Quwain", key: "umm-al-quwain", pin: { x: 490.6, y: 90.9 }, label: { x: 462, y: 82, anchor: "end" } },
    { name: "Ras Al Khaimah", key: "ras-al-khaimah", pin: { x: 532.1, y: 64.1 }, label: { x: 506, y: 50, anchor: "end" } },
    { name: "Fujairah", key: "fujairah", pin: { x: 573.2, y: 143 }, label: { x: 589, y: 148, anchor: "start" } },
  ],
  worldwide: ["India", "Remote, worldwide"],
};

/* --------------------------- process + faq sections ------------------------ */

export const processIntro = {
  headingPlain: "From first call to",
  headingAccent: "launch day",
  intro:
    "You work directly with me from brief to launch: requirements, design, code, testing and deployment. No middlemen, no hand-offs.",
};

export const processSteps: { title: string; text: string }[] = [
  { title: "Discover", text: "We go through your goals, users and must-haves. I then define a clear first release and what it needs to connect to." },
  { title: "Design", text: "I map out the screens and flow, then design the key tasks for the devices your users actually use." },
  { title: "Develop", text: "I build the interface, data and backend logic together, sharing working builds along the way for your feedback." },
  { title: "Test", text: "I walk through real workflows, permissions, edge cases and screen sizes before anything goes live." },
  { title: "Launch", text: "I deploy the agreed release, hand it over with clear notes and set up how ongoing support will work." },
];

export const faqIntro = {
  headingPlain: "Questions,",
  headingAccent: "answered",
  subtitle: "Can't see your question? Send it over and I'll reply personally.",
  link: { label: "Ask me directly", href: "#guestbook" },
};

export const faqs: { question: string; answer: string }[] = [
  { question: "How much does a custom website cost in the UAE?", answer: "It depends on scope. Send me your requirements and I'll give you a fixed quote." },
  { question: "How long will development take?", answer: "It depends on scope. Once I've seen your requirements I'll share a realistic timeline with clear milestones." },
  { question: "What support is available after launch?", answer: "Support is agreed up front, so you know who looks after what once the site is live. Tell me what you need and I'll outline the options." },
  { question: "Can you develop both the frontend and backend?", answer: "Yes. I build the interface and the backend behind it, including the database, logins and APIs, as one piece of work." },
  { question: "Can you replace an existing WordPress website?", answer: "Yes. I review what you have today, rebuild it and move your content across, keeping your important URLs working." },
  { question: "Do you work with businesses outside the UAE?", answer: "Yes. I work remotely with clients in the UAE and abroad, and we agree communication and review times at the start." },
];
