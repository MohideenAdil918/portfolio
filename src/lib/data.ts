/* ==========================================================================
 *  PORTFOLIO CONTENT — EDIT THIS FILE ONLY
 *  Every section of the site reads from here. Swap the sample values with
 *  your own name, projects, skills, awards and links and the whole site
 *  updates automatically.
 * ========================================================================== */

export const profile = {
  name: "Your Name",
  firstName: "Your",
  lastName: "Name",
  role: "Full Stack Developer",
  tagline: "AI-assisted workflow · Hands-on coding knowledge",
  // parthh.in-style impact line used in the hero availability chip
  availability: "Open to freelance & full-time",
  location: "Bengaluru, IN",
  email: "hello@yourname.dev",
  enquiryLine: "Project enquiries · India & worldwide",
  // parthh.in-style one-liner about what you do
  impactLine: "I design and build products that deliver real impact.",
  bio: "Full Stack Developer from Bengaluru. I build websites, mobile apps, and practical AI tools — from the first brief to the deployed product.",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Method", href: "#method" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const stats = {
  projects: 12,
  podiums: 4,
  clients: 6,
};

/* ------------------------------- projects -------------------------------- */

export type ProjectStatus =
  | "Published"
  | "Client work"
  | "In progress"
  | "Competition build"
  | "Concept"
  | "Personal project";

export interface Project {
  name: string;
  status: ProjectStatus;
  accent: string; // status text color
  thumb: string; // gradient pair for the generated mock screenshot
  glyph: string; // single glyph shown on the mock screenshot
  tags: string[]; // parthh.in-style tech chips
  href?: string;
}

export const projects: Project[] = [
  {
    name: "Nimbus Dashboard",
    status: "Published",
    accent: "#FF007F",
    thumb: ["#dff3cb", "#8ed462"],
    glyph: "N",
    tags: ["React", "TypeScript", "Tailwind"],
    href: "#",
  },
  {
    name: "Fluxmart Store",
    status: "Published",
    accent: "#23AEFE",
    thumb: ["#d6eaff", "#2ba0ff"],
    glyph: "F",
    tags: ["Next.js", "Stripe", "Postgres"],
    href: "#",
  },
  {
    name: "PulseChat",
    status: "Client work",
    accent: "#183B66",
    thumb: ["#ffe3de", "#ff705d"],
    glyph: "P",
    tags: ["Node.js", "Socket.io", "Redis"],
    href: "#",
  },
  {
    name: "TaskForge",
    status: "Published",
    accent: "#8a7000",
    thumb: ["#fff9c2", "#f5e211"],
    glyph: "T",
    tags: ["React", "Zustand", "DnD Kit"],
    href: "#",
  },
  {
    name: "InsightBoard AI",
    status: "Competition build",
    accent: "#FF007F",
    thumb: ["#e6dcff", "#8b5cf6"],
    glyph: "I",
    tags: ["Python", "FastAPI", "LangChain"],
    href: "#",
  },
  {
    name: "Cafe Aroma",
    status: "Client work",
    accent: "#23AEFE",
    thumb: ["#ffe9d6", "#ff9f43"],
    glyph: "C",
    tags: ["Next.js", "Prisma", "Cloudinary"],
    href: "#",
  },
  {
    name: "FitTrack Mobile",
    status: "In progress",
    accent: "#183B66",
    thumb: ["#dcf5ee", "#2dd4a7"],
    glyph: "W",
    tags: ["Flutter", "Firebase", "Charts"],
    href: "#",
  },
  {
    name: "Petals Studio",
    status: "Published",
    accent: "#FF007F",
    thumb: ["#ffe1ec", "#ff6ea9"],
    glyph: "S",
    tags: ["React", "GSAP", "Sanity"],
    href: "#",
  },
  {
    name: "AgroSense Assist",
    status: "Competition build",
    accent: "#8a7000",
    thumb: ["#e2f2c8", "#7bb661"],
    glyph: "A",
    tags: ["Next.js", "Gemini", "Twilio"],
    href: "#",
  },
  {
    name: "Lumen Portfolio",
    status: "Personal project",
    accent: "#23AEFE",
    thumb: ["#e0dbce", "#a3a69e"],
    glyph: "L",
    tags: ["Three.js", "Next.js", "Framer Motion"],
    href: "#",
  },
];

/* --------------------------- method (how I build) ------------------------- */

export const methodSteps = [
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

/* ------------------------------ spotlight -------------------------------- */

export const spotlight = {
  eyebrow: "Inside a live build",
  skipLabel: "Skip to skills",
  project: "NIMBUS DASHBOARD",
  count: "01 / 05",
  panels: [
    {
      title: "The product",
      body: "A real-time analytics workspace for small teams — dashboards, alerts, and reports in one place.",
    },
    {
      title: "Start with the interface.",
      body: "React and TypeScript shape the whole experience.",
    },
    {
      title: "Access has a structure.",
      body: "Role-based authentication and team workspaces support the platform.",
    },
    {
      title: "The interface connects to data.",
      body: "Postgres and Redis keep the numbers live.",
    },
    {
      title: "AI-assisted. Code understood.",
      body: "I work with AI and write code myself, then test, debug, and refine the result.",
    },
  ],
  caseStudyText:
    "A real-time analytics workspace, from its public interface to the data pipeline that keeps it honest.",
  caseCta: "View case study",
  visitCta: "Visit Nimbus",
  marquee: [
    "WEB",
    "MOBILE",
    "AI INTEGRATIONS",
    `${stats.podiums} COMPETITION PODIUMS`,
    "BENGALURU",
  ],
};

/* -------------------------------- skills --------------------------------- */

export interface SkillCategory {
  id: string;
  label: string;
  note: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "ai",
    label: "AI & LLM",
    note: "Agents & retrieval",
    skills: ["Claude", "Gemini", "LangChain", "RAG pipelines", "Ollama", "Embeddings"],
  },
  {
    id: "lang",
    label: "Languages",
    note: "Core fluency",
    skills: ["TypeScript", "JavaScript", "Python", "SQL", "Dart"],
  },
  {
    id: "backend",
    label: "Backend & cloud",
    note: "APIs & infrastructure",
    skills: ["Node.js", "FastAPI", "Postgres", "Firebase", "Docker", "Vercel"],
  },
  {
    id: "frontend",
    label: "Frontend",
    note: "Interfaces & motion",
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js"],
  },
  {
    id: "mobile",
    label: "Mobile & ops",
    note: "Ship everywhere",
    skills: ["Flutter", "React Native", "GitHub Actions", "Expo"],
  },
  {
    id: "design",
    label: "Design",
    note: "Look & feel",
    skills: ["Figma", "Design systems", "Brand & print"],
  },
];

export const marqueeSkills = [
  "Claude",
  "Gemini",
  "LangChain",
  "Ollama",
  "Python",
  "JavaScript",
  "TypeScript",
  "FastAPI",
  "Node.js",
  "Firebase",
  "Vercel",
  "React",
  "Next.js",
  "Tailwind CSS",
  "GSAP",
  "Framer Motion",
  "Three.js",
  "Flutter",
  "Git",
  "GitHub Actions",
];

export const skillsIntro = {
  eyebrow: "The stack",
  heading: "The toolbox.",
  body: "React and Next.js in front, Node and FastAPI behind, Postgres and cloud underneath. On the AI side I integrate and orchestrate models — I don't train them. Pick a discipline to filter the field.",
};

/* -------------------------------- honors --------------------------------- */

export interface Honor {
  rank: string;
  first: boolean; // gold rank treatment
  date: string;
  event: string;
  venue: string;
  project: string;
  stamp: string;
  extra?: string;
}

export const honorsIntro = {
  eyebrow: "Recognition",
  heading: "Four competition podiums.",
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

/* -------------------------------- about ---------------------------------- */

export const ledger = [
  {
    role: "Freelance Full Stack Developer",
    org: "Independent · Bengaluru",
    period: "2025–present",
  },
  {
    role: "B.E. Computer Science",
    org: "Visvesvaraya Technological University",
    period: "2021–2025",
  },
  {
    role: "Web development intern",
    org: "A small studio in Bengaluru",
    period: "Jun 2024",
  },
  {
    role: "Python development intern",
    org: "A SaaS startup, Bengaluru",
    period: "May 2023",
  },
];

export const offer = {
  eyebrow: "What I take on",
  heading:
    "Websites, mobile apps, and useful AI integrations — from the first brief to the deployed product.",
  chips: ["Web & mobile applications", "AI automation", "Brand & print design"],
  cta: "Start a project",
};

/* ------------------------------- contact --------------------------------- */

export const socials = [
  { label: "GitHub", href: "https://github.com/yourname", icon: "github" as const },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourname", icon: "linkedin" as const },
  { label: "Instagram", href: "https://instagram.com/yourname", icon: "instagram" as const },
  { label: "WhatsApp", href: "https://wa.me/910000000000", icon: "whatsapp" as const },
];
