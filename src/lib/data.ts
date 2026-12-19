/* ==========================================================================
 *  PORTFOLIO CONTENT — 1:1 with https://parthh.in/
 * ========================================================================== */

import { asset } from "@/lib/asset";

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
  { label: "Designs", href: "/designs" },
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
      { name: "Website Designs", href: "/designs" },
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
