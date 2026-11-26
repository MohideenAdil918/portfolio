"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Command as CommandIcon, Menu, Moon, Sun, X } from "lucide-react";
import { nav, navMore, profile } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  Fixed top navigation, parthh.in-style: a centered glass pill with  */
/*  logo + role stack on the left, links + More + utilities inside.    */
/* ------------------------------------------------------------------ */

export function Header() {
  const [open, setOpen] = useState(false); // mobile overlay
  const [more, setMore] = useState(false); // More dropdown
  const [dark, setDark] = useState<boolean | null>(null); // null = not yet read on client
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains("dark"));
    sync();
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    mql.addEventListener("change", sync);
    const close = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMore(false);
    };
    document.addEventListener("mousedown", close);
    return () => {
      mql.removeEventListener("change", sync);
      document.removeEventListener("mousedown", close);
    };
  }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  const go = (href: string) => {
    setOpen(false);
    setMore(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const initials = profile.firstName.slice(0, 2).toUpperCase();

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[100] flex justify-center px-4 pt-3 md:pt-4 pointer-events-none">
        <motion.div
          initial={{ y: -28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
          className="pointer-events-auto w-full max-w-[880px] h-14 md:h-16 flex items-center justify-between rounded-full bg-white/85 dark:bg-[#111111]/85 backdrop-blur-xl ring-1 ring-black/10 dark:ring-white/10 pl-2 pr-2 md:pl-3 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]"
        >
          {/* brand */}
          <button
            type="button"
            onClick={() => go("#top")}
            className="flex items-center gap-3 group"
            aria-label="Back to top"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold tracking-widest transition-transform duration-300 group-hover:scale-105">
              {initials}
            </span>
            <span className="hidden lg:flex flex-col items-start">
              <span className="text-[8px] tracking-[0.3em] uppercase text-neutral-500 dark:text-white/50 leading-none whitespace-nowrap">
                Creative Engineer
              </span>
              <span className="flex items-center gap-1.5 text-[9px] tracking-[0.15em] text-green-600 uppercase mt-1 whitespace-nowrap font-medium">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60 animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-600" />
                </span>
                Building the Future
              </span>
            </span>
          </button>

          {/* desktop links */}
          <nav className="hidden md:flex items-center gap-1 relative z-50" aria-label="Primary">
            {nav.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => go(item.href)}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-300"
              >
                {item.label}
              </button>
            ))}

            {/* More dropdown */}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMore((v) => !v)}
                aria-expanded={more}
                className="flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-300"
              >
                More
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${more ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {more && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="absolute right-0 top-full mt-3 w-44 rounded-xl bg-white dark:bg-[#111111] ring-1 ring-black/10 dark:ring-white/10 shadow-xl p-1.5 origin-top-right"
                  >
                    {navMore.map((item) => (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => go(item.href)}
                        className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* utilities */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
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
            </button>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-command-menu"))}
              aria-label="Open command menu"
              className="hidden md:flex h-9 items-center gap-1.5 rounded-full px-3 font-geist-mono text-[11px] text-neutral-500 dark:text-neutral-400 ring-1 ring-black/10 dark:ring-white/10 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <CommandIcon className="h-3 w-3" />K
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-full text-neutral-700 dark:text-neutral-200 hover:bg-black/5 dark:hover:bg-white/10"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </header>

      {/* mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[110] bg-neutral-50 dark:bg-black flex flex-col"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="text-xs font-bold tracking-widest uppercase">
                {profile.firstName}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-black/10 dark:ring-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 px-8" aria-label="Mobile">
              {[...nav, ...navMore].map((item, i) => (
                <motion.button
                  key={item.href}
                  type="button"
                  onClick={() => go(item.href)}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.05, duration: 0.45, ease: EASE }}
                  className="text-left text-4xl font-bold tracking-tight py-2 text-neutral-900 dark:text-white"
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>
            <div className="px-8 pb-10">
              <p className="t-micro text-neutral-500 dark:text-neutral-400">{profile.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* Exposed for the showcase: a small colored status pill. */
export function StatusPill({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-geist-mono text-[10px] uppercase tracking-[0.14em]"
      style={{ color, background: `${color}1f`, border: `1px solid ${color}44` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

export { Link };
