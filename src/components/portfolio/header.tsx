"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Command as CommandIcon,
  Menu as MenuIcon,
  Moon,
  Phone,
  Sun,
  X,
  House,
  User,
  Briefcase,
  FileText,
} from "lucide-react";
import { nav, navMore, profile } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  Dark dock navigation — always-dark pill bar in both themes,        */
/*  hover-circle nav pills with label roll, More mega-dropdown with    */
/*  a feature card, theme toggle with clip-path circle expand,         */
/*  Book-a-Call pill and a ⌘K button. Mobile gets a liquid-glass bar.  */
/* ------------------------------------------------------------------ */

function SectionSpy({ onActive }: { onActive: (hash: string) => void }) {
  useEffect(() => {
    const ids = ["top", "work", "skills", "voices", "contact"];
    const onScroll = () => {
      let current = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = id;
      }
      onActive(`#${current}`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onActive]);
  return null;
}

function NavPill({
  label,
  active,
  onClick,
  chevron = false,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
  chevron?: boolean;
}) {
  const Comp = onClick ? "button" : "span";
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`nav-pill ${active ? "active-pill" : ""}`}
      aria-current={active ? "true" : undefined}
    >
      <span aria-hidden="true" className="hover-circle" />
      <span className="label-stack">
        <span className="pill-label inline-flex items-center gap-1">
          {label}
          {chevron && <ChevronDown className="h-3 w-3 opacity-70" aria-hidden="true" />}
        </span>
        <span className="pill-label-hover inline-flex items-center gap-1" aria-hidden="true">
          {label}
          {chevron && <ChevronDown className="h-3 w-3" />}
        </span>
      </span>
    </Comp>
  );
}

/** Round utility button in the dock (theme toggle / cmdk). */
function DockRound({
  children,
  onClick,
  label,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="group relative isolate flex items-center justify-center rounded-full bg-[#111111] border border-white/[0.11] ring-1 ring-black/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.11),inset_0_-1px_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:border-white/25"
    >
      <span className="relative z-[2] flex items-center justify-center text-white/70 transition-colors duration-300 group-hover:text-white">
        {children}
      </span>
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [dark, setDark] = useState<boolean | null>(null);
  const [active, setActive] = useState("#top");
  const moreRef = useRef<HTMLDivElement>(null);
  const themeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains("dark"));
    sync();
    const close = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMore(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const toggleTheme = () => {
    const btn = themeBtnRef.current;
    const next = !document.documentElement.classList.contains("dark");
    // circle-expand overlay painted in the NEXT theme's background
    if (btn) {
      const r = btn.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      const overlay = document.createElement("div");
      overlay.className = "theme-transition-overlay";
      overlay.style.background = next ? "#000000" : "#fafafa";
      overlay.style.setProperty("--theme-transition-x", `${x}px`);
      overlay.style.setProperty("--theme-transition-y", `${y}px`);
      overlay.style.setProperty("--theme-transition-radius", `${radius}px`);
      document.body.appendChild(overlay);
      window.setTimeout(() => overlay.remove(), 700);
    }
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  const go = (href: string) => {
    setOpen(false);
    setMore(false);
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(href, "_blank", "noopener");
    }
  };

  const initials = profile.firstName.slice(0, 2).toUpperCase();

  return (
    <>
      <SectionSpy onActive={setActive} />

      {/* ------------------------- desktop dock ------------------------- */}
      <nav
        aria-label="Primary"
        className="fixed top-0 left-0 w-full z-[100] hidden md:flex justify-center pointer-events-none px-6"
      >
        <div className="w-full h-16 md:h-20 flex items-center justify-between pointer-events-auto">
          {/* brand */}
          <div className="flex items-center gap-4 w-[200px]">
            <button
              type="button"
              onClick={() => go("#top")}
              className="relative flex items-center justify-center h-10 w-10 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold tracking-widest transition-all duration-300 hover:scale-105 group"
              aria-label="Back to top"
            >
              {initials}
            </button>
            <div className="hidden lg:flex items-center gap-3 border-l border-white/10 pl-4 overflow-hidden">
              <div className="relative flex h-4.5 w-4.5 items-center justify-center">
                <span className="absolute inset-0 bg-green-600/20 blur-lg rounded-full opacity-50" />
                <span className="relative z-10 h-2 w-2 rounded-full bg-green-600 shadow-[0_0_8px_rgba(22,163,74,0.5)]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] tracking-[0.3em] uppercase text-white/50 leading-none whitespace-nowrap">
                  Creative Engineer
                </span>
                <span className="flex items-center gap-1 text-[9px] tracking-[0.15em] text-green-600 uppercase mt-1 whitespace-nowrap font-medium">
                  <span className="h-1 w-1 rounded-full bg-green-500" />
                  Building the Future
                </span>
              </div>
            </div>
          </div>

          {/* center pill group */}
          <div className="flex-1 flex justify-center relative z-50">
            <div className="relative isolate hidden md:flex items-center rounded-full overflow-visible bg-[#111111] border border-white/[0.11] ring-1 ring-black/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.11),inset_0_-1px_0_rgba(255,255,255,0.04)]">
              <ul className="relative flex items-center m-0 px-1.5 py-1 h-full list-none z-[3] gap-0">
                {nav.map((item) => (
                  <li key={item.href} className="relative flex h-full">
                    <NavPill
                      label={item.label}
                      active={active === item.href}
                      onClick={() => go(item.href)}
                    />
                  </li>
                ))}

                {/* More mega-dropdown */}
                <li className="relative flex h-full group/more" ref={moreRef}>
                  <button
                    type="button"
                    onClick={() => setMore((v) => !v)}
                    aria-expanded={more}
                    className="nav-pill"
                  >
                    <span aria-hidden="true" className="hover-circle" />
                    <span className="label-stack">
                      <span className="pill-label inline-flex items-center gap-1">
                        More
                        <ChevronDown
                          className={`h-3 w-3 opacity-70 transition-transform duration-300 ${more ? "rotate-180" : ""}`}
                        />
                      </span>
                      <span className="pill-label-hover inline-flex items-center gap-1" aria-hidden="true">
                        More
                        <ChevronDown className="h-3 w-3" />
                      </span>
                    </span>
                  </button>

                  <AnimatePresence>
                    {more && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[530px] bg-white/95 dark:bg-[#0a0a0a]/90 backdrop-blur-xl border border-neutral-200 dark:border-white/10 rounded-3xl p-2 shadow-2xl flex overflow-hidden origin-top"
                      >
                        {/* feature card */}
                        <button
                          type="button"
                          onClick={() => go("#contact")}
                          className="w-[260px] shrink-0 relative overflow-hidden rounded-2xl border border-black/10 dark:border-white/[0.14] dark:border-t-white/[0.25] hover:border-black/20 dark:hover:border-white/30 bg-neutral-200 dark:bg-[#141414] transition-all duration-300 group/feat text-left"
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 200 200"
                            className="absolute inset-0 m-auto w-44 h-44 group-hover/feat:scale-105 transition-transform duration-500 ease-out"
                          >
                            <defs>
                              <linearGradient id="feat-g1" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#ff8000" />
                                <stop offset="50%" stopColor="#ff00cc" />
                                <stop offset="100%" stopColor="#0044ff" />
                              </linearGradient>
                            </defs>
                            <circle cx="100" cy="100" r="86" fill="none" stroke="url(#feat-g1)" strokeWidth="1.5" opacity="0.8" />
                            <circle cx="100" cy="100" r="64" fill="none" stroke="url(#feat-g1)" strokeWidth="1.2" opacity="0.55" />
                            <circle cx="100" cy="100" r="42" fill="none" stroke="url(#feat-g1)" strokeWidth="1" opacity="0.4" />
                            <circle cx="100" cy="100" r="20" fill="url(#feat-g1)" opacity="0.9" />
                          </svg>
                          <div className="absolute top-5 left-5 z-10">
                            <h3 className="font-outfit text-xl font-bold text-neutral-900 dark:text-white">
                              Contact
                            </h3>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                              Start a project
                            </p>
                          </div>
                        </button>

                        {/* link rows */}
                        <div className="flex-1 flex flex-col gap-2 min-w-0">
                          {navMore.map((item) => (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => go(item.href)}
                              className="group flex items-center gap-4 p-3 rounded-2xl bg-neutral-100/80 dark:bg-white/5 hover:bg-neutral-200/80 dark:hover:bg-white/10 border border-transparent dark:border-white/5 transition-all duration-200 text-left"
                            >
                              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-tangerine via-magenta to-electric text-white shrink-0">
                                {item.label === "Contact" ? (
                                  <User className="h-4 w-4" />
                                ) : item.label === "GitHub" ? (
                                  <CommandIcon className="h-4 w-4" />
                                ) : (
                                  <Phone className="h-4 w-4" />
                                )}
                              </span>
                              <span className="flex flex-col gap-0.5 truncate">
                                <span className="text-[15px] font-outfit font-semibold text-neutral-900 dark:text-white leading-none truncate">
                                  {item.label}
                                </span>
                                <span className="text-[13px] font-outfit text-neutral-500 dark:text-neutral-400 font-normal truncate">
                                  {item.note}
                                </span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>

                <li className="relative flex h-full items-center" aria-hidden="true">
                  <div className="w-[1px] h-4 bg-white/10 mx-2" />
                </li>

                {/* theme toggle */}
                <li className="relative flex h-full">
                  <button
                    ref={themeBtnRef}
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    className="group relative inline-flex items-center justify-center h-full overflow-hidden rounded-full bg-white/[0.035] border border-white/[0.09] px-3 py-1.5 text-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 hover:text-white hover:border-white/25"
                  >
                    <span className="flex items-center gap-1.5 min-w-[14px]">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={dark === null ? "unknown" : dark ? "moon" : "sun"}
                          initial={{ rotate: -90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={{ rotate: 90, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="flex"
                        >
                          {dark === null ? (
                            <span className="h-4 w-4" />
                          ) : dark ? (
                            <Moon className="h-4 w-4" />
                          ) : (
                            <Sun className="h-4 w-4" />
                          )}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </button>
                </li>

                <li className="relative flex h-full">
                  <button
                    type="button"
                    onClick={() => go("mailto:hello@arjunmehta.dev")}
                    className="book-call-pill group relative isolate inline-flex items-center justify-center h-full overflow-hidden rounded-full border px-4 py-1.5 text-sm whitespace-nowrap transition-all duration-300 font-outfit"
                  >
                    <span className="relative z-[2]">Book a Call</span>
                    <span aria-hidden="true" className="book-call-glow absolute bottom-0 left-0 h-px w-full rounded-full" />
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* cmdk button */}
          <div className="hidden md:flex items-center justify-end w-[200px]">
            <DockRound label="Open command menu" onClick={() => window.dispatchEvent(new CustomEvent("open-command-menu"))}>
              <CommandIcon className="h-4 w-4" />
            </DockRound>
          </div>
        </div>
      </nav>

      {/* ------------------------- mobile bar ------------------------- */}
      <div className="md:hidden fixed top-4 left-0 w-full flex justify-center z-[100] px-4">
        <motion.div
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          className="relative w-full max-w-[420px] cursor-default rounded-2xl bg-white/80 dark:bg-[#0a0a0a]/60 backdrop-blur-xl border border-neutral-200 dark:border-white/10 shadow-lg shadow-black/10 dark:shadow-black/20 overflow-hidden pointer-events-auto"
        >
          <div className="h-[48px] w-full flex items-center px-4 gap-3">
            <button
              type="button"
              onClick={() => go("#top")}
              className="relative flex items-center justify-center h-8 w-8 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-[10px] font-bold tracking-widest"
              aria-label="Back to top"
            >
              {initials}
            </button>
            <span className="h-5 w-px bg-neutral-300 dark:bg-white/15" aria-hidden="true" />
            <span className="flex-1 text-neutral-800 dark:text-white/90 text-xs font-medium tracking-wide truncate">
              {profile.name}
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-neutral-200/50 dark:bg-white/10 hover:bg-neutral-300/50 dark:hover:bg-white/20 transition-all duration-300"
            >
              {dark ? <Moon className="h-3.5 w-3.5 text-neutral-600 dark:text-white" /> : <Sun className="h-3.5 w-3.5 text-neutral-600 dark:text-white" />}
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-neutral-200/50 dark:bg-white/10 hover:bg-neutral-300/50 dark:hover:bg-white/20 transition-all duration-300"
            >
              <MenuIcon className="h-4 w-4 text-neutral-600 dark:text-white" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* ------------------------- mobile menu ------------------------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[110] bg-white dark:bg-[#0a0a0a] flex flex-col"
          >
            <div className="h-[48px] flex items-center px-5 gap-3 mt-4">
              <span className="flex items-center justify-center h-9 w-9 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-[10px] font-bold tracking-widest">
                {initials}
              </span>
              <span className="h-5 w-px bg-neutral-300 dark:bg-white/15" aria-hidden="true" />
              <span className="flex-1 text-neutral-800 dark:text-white/90 text-xs font-medium tracking-wide">
                {profile.name}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex items-center justify-center w-8 h-8 rounded-full bg-neutral-200/50 dark:bg-white/10 transition-all duration-300"
              >
                <X className="h-4 w-4 text-neutral-600 dark:text-white" />
              </button>
            </div>
            <nav
              aria-label="Mobile"
              className="flex flex-col gap-0.5 px-3 pb-6 mt-3 max-h-[65vh] overflow-y-auto nice-scroll"
            >
              {[
                { label: "Home", href: "#top", icon: House },
                { label: "Work", href: "#work", icon: Briefcase },
                { label: "Skills", href: "#skills", icon: FileText },
                { label: "Voices", href: "#voices", icon: User },
              ].map((item, i) => (
                <motion.button
                  key={item.href}
                  type="button"
                  onClick={() => go(item.href)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: EASE }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-600 dark:text-white/70 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5 transition-all"
                >
                  <span className="opacity-70">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm">{item.label}</span>
                </motion.button>
              ))}
              <div className="h-px bg-neutral-200 dark:bg-white/10 my-1 mx-2" aria-hidden="true" />
              <motion.button
                type="button"
                onClick={() => go("mailto:hello@arjunmehta.dev")}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.4, ease: EASE }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-neutral-900 dark:bg-white/10 text-white hover:bg-neutral-800 dark:hover:bg-white/15 transition-all"
              >
                <span className="opacity-70">
                  <Phone className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium">Book a Call</span>
              </motion.button>
              <motion.button
                type="button"
                onClick={() => {
                  setOpen(false);
                  window.dispatchEvent(new CustomEvent("open-command-menu"));
                }}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.4, ease: EASE }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-600 dark:text-white/70 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5 transition-all"
              >
                <span className="opacity-70">
                  <CommandIcon className="h-5 w-5" />
                </span>
                <span className="text-sm">Command Menu</span>
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
