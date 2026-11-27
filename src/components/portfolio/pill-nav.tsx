"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Sparkles, Code2, Github, MessageSquareHeart, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, navMore, profile } from "@/lib/data";
import { ThemeToggle } from "./theme-toggle";

/* ------------------------------------------------------------------ */
/*  PillNav — dark dock with per-item expanding hover circles          */
/*  (circle scales from a bottom pivot, label slides up, a hover       */
/*  label slides in from below), active white pill, More mega-menu,    */
/*  book-call pill, theme toggle. 1:1 with parthh.in nav behaviour.    */
/* ------------------------------------------------------------------ */

interface ItemRect {
  size: number; // circle diameter
  below: number; // px hidden below the pill
  origin: string; // transform-origin
  h: number;
}

export function PillNav() {
  const circleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [rects, setRects] = useState<ItemRect[]>([]);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const count = nav.length + 1; // + "More"

  /* measure every item and compute the circle that covers it, pivoting
     near the bottom edge — same geometry as the original GSAP code */
  useLayoutEffect(() => {
    const measure = () => {
      const next: ItemRect[] = [];
      itemRefs.current.forEach((li, i) => {
        const a = li?.querySelector(".nav-pill") as HTMLElement | null;
        if (!li || !a) return;
        const { width: w, height: h } = a.getBoundingClientRect();
        if (w === 0 || h === 0) return;
        const radius = (w * w) / 4 / (2 * h) + h / 2; // (w²/4 + h²) / 2h
        const size = Math.ceil(2 * radius) + 2;
        const below = Math.ceil(radius - Math.sqrt(Math.max(0, radius * radius - (w * w) / 4))) + 1;
        next[i] = {
          size,
          below,
          origin: `50% ${size - below}px`,
          h,
        };
      });
      setRects(next);
    };
    measure();
    const t = setTimeout(() => {
      measure();
      requestAnimationFrame(measure);
    }, 120);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, []);

  /* scroll-spy for the active pill */
  useEffect(() => {
    const ids = ["top", "work", "skills", "about", "voices", "contact"];
    const onScroll = () => {
      let current = 0;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          const map: Record<string, number> = {
            top: 0,
            work: 1,
            skills: 2,
            about: 3,
            voices: 3,
            contact: 3,
          };
          current = map[id] ?? 0;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [...nav, { label: "More", href: "#more" }];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[100] hidden md:flex justify-center pointer-events-none px-6">
        <div className="w-full h-16 md:h-20 flex items-center justify-between transition-all pointer-events-auto">
          {/* left: logo + role badge */}
          <div className="flex items-center gap-4 w-[200px]">
            <Link
              href="#top"
              className="relative flex items-center justify-center transition-all duration-300 hover:scale-105 group"
            >
              <span className="size-8 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black flex items-center justify-center font-clash font-bold text-sm shadow-md group-hover:shadow-lg transition-shadow">
                {profile.firstName[0]}
                {profile.name.split(" ")[1]?.[0]}
              </span>
            </Link>
            <div className="hidden lg:flex items-center gap-3 border-l border-white/10 pl-4 overflow-hidden">
              <div className="relative group/emerald">
                <div className="absolute inset-0 bg-green-600/20 blur-lg rounded-full opacity-50 group-hover/emerald:opacity-100 transition-opacity duration-500" />
                { }
                <img
                  src="/icons/emerald.svg"
                  alt="Emerald"
                  width={18}
                  height={18}
                  className="relative z-10 w-4.5 h-4.5 drop-shadow-[0_0_8px_rgba(22,163,74,0.5)]"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-outfit text-[8px] tracking-[0.3em] uppercase text-neutral-500 dark:text-white/50 leading-none whitespace-nowrap">
                  {profile.eyebrowRole}
                </span>
                <span className="font-outfit text-[9px] tracking-[0.15em] text-green-600 uppercase mt-1 whitespace-nowrap font-medium">
                  {profile.eyebrowTagline}
                </span>
              </div>
            </div>
          </div>

          {/* center: pill dock */}
          <motion.div className="flex-1 flex justify-center relative z-50">
            <div
              className="relative isolate hidden md:flex items-center rounded-full overflow-visible bg-[#111111] border border-white/[0.11] ring-1 ring-black/50 pill-3d before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:rounded-full before:bg-[linear-gradient(180deg,rgba(255,255,255,0.045),transparent_54%)] z-[101]"
              style={{ height: "42px" }}
            >
              <ul className="relative flex items-center m-0 px-1.5 py-1 h-full list-none z-[3] gap-0">
                {items.map((item, i) => (
                  <li
                    key={item.label}
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    className="relative flex h-full group/pill"
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <Link
                      href={item.href}
                      className={`nav-pill relative overflow-hidden inline-flex items-center justify-center h-full no-underline rounded-full box-border cursor-pointer px-4 py-1.5 transition-all duration-500 ${
                        active === i ? "active-pill text-black" : "text-white/65 hover:text-white/85"
                      }`}
                      style={{ background: "transparent" }}
                      onClick={() => setActive(i)}
                    >
                      {/* expanding hover circle */}
                      {rects[i] && (
                        <span
                          className="hover-circle absolute left-1/2 bottom-0 rounded-full z-[1] block pointer-events-none bg-white"
                          style={{
                            width: rects[i].size,
                            height: rects[i].size,
                            bottom: -rects[i].below,
                            transformOrigin: rects[i].origin,
                            transform: `translateX(-50%) scale(${hovered === i ? 1.2 : 0})`,
                            transition: `transform ${hovered === i ? 0.55 : 0.45}s cubic-bezier(0.22, 1, 0.36, 1)`,
                            willChange: "transform",
                          }}
                        />
                      )}

                      {/* active top glow */}
                      {active === i && (
                        <div className="absolute inset-0 -z-10 w-full rounded-full bg-white/[0.025]">
                          <div className="absolute -top-[9px] left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full bg-white">
                            <div className="absolute -top-2 -left-2 h-6 w-12 rounded-full bg-white/10 blur-md" />
                            <div className="absolute -top-1 h-6 w-8 rounded-full bg-white/10 blur-md" />
                            <div className="absolute top-0 left-2 h-4 w-4 rounded-full bg-white/10 blur-sm" />
                          </div>
                        </div>
                      )}

                      {/* label stack */}
                      <span className="label-stack relative inline-block leading-[1] z-[2] overflow-visible">
                        <span
                          className="pill-label relative z-[2] inline-block leading-[1] font-outfit text-sm font-light transition-[text-shadow,color,transform] duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{
                            transform:
                              hovered === i
                                ? `translateY(${-(rects[i]?.h ?? 28) - 6}px)`
                                : "translateY(0)",
                          }}
                        >
                          {item.label}
                          {item.label === "More" && (
                            <ChevronDown className="inline w-3 h-3 ml-0.5 opacity-70" />
                          )}
                        </span>
                        <span
                          className="pill-label-hover absolute left-0 top-0 z-[3] inline-block font-outfit text-sm font-light text-black whitespace-nowrap transition-[transform,opacity] duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{
                            transform:
                              hovered === i
                                ? "translateY(0)"
                                : `translateY(${(rects[i]?.h ?? 28) + 80}px)`,
                            opacity: hovered === i ? 1 : 0,
                          }}
                        >
                          {item.label}
                          {item.label === "More" && (
                            <ChevronDown className="inline w-3 h-3 ml-0.5" />
                          )}
                        </span>
                      </span>
                    </Link>

                    {/* More mega dropdown (state-driven) */}
                    {item.label === "More" && (
                      <div
                        className={`absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[430px] bg-white/95 dark:bg-[#0a0a0a]/90 backdrop-blur-xl border border-neutral-200 dark:border-white/10 rounded-3xl p-2 transition-all duration-300 shadow-2xl overflow-hidden flex flex-col gap-2 z-[50] ${
                          hovered === i ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-2"
                        }`}
                      >
                        {navMore.map((l, mi) => {
                          const icons = [Sparkles, Github, MessageSquareHeart];
                          const Icon = icons[mi % icons.length];
                          return (
                            <Link
                              key={l.label}
                              href={l.href}
                              onClick={() => setActive(items.length - 1)}
                              className="group/item flex items-center gap-3 rounded-2xl border border-transparent hover:border-black/10 dark:hover:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/5 px-4 py-3 transition-all duration-300"
                            >
                              <span className="flex size-9 items-center justify-center rounded-xl bg-neutral-200 dark:bg-white/10 text-neutral-700 dark:text-white/80 group-hover/item:scale-105 transition-transform duration-300">
                                <Icon className="size-4" />
                              </span>
                              <span className="flex flex-col">
                                <span className="font-outfit text-sm font-semibold text-neutral-900 dark:text-white">
                                  {l.label}
                                </span>
                                <span className="font-outfit text-xs text-neutral-500 dark:text-white/40">
                                  {l.note}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* right: theme + book call */}
          <div className="flex items-center justify-end gap-3 w-[200px]">
            <ThemeToggle />
            <a
              href="mailto:hello@arjunmehta.dev"
              className="book-call-pill book-call relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-outfit transition-colors duration-300"
            >
              <span className="book-call-glow relative flex size-1.5 rounded-full bg-current opacity-60" />
              Book Call
            </a>
          </div>
        </div>
      </nav>

      {/* mobile top pill — blurred glass bar (parthh.in mobile header) */}
      <div className="md:hidden fixed top-4 left-0 w-full flex justify-center z-[100] px-4">
        <div className="w-full flex justify-center">
          <div className="h-[48px] w-full flex items-center px-3 shrink-0 gap-3 rounded-2xl bg-white/80 dark:bg-[#0a0a0a]/60 backdrop-blur-xl border border-neutral-200 dark:border-white/10 shadow-lg shadow-black/10 dark:shadow-black/20 overflow-hidden">
            <Link href="#top" className="flex items-center gap-2">
              <span className="size-8 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black flex items-center justify-center font-clash font-bold text-sm">
                AM
              </span>
              <span className="font-clash font-semibold text-sm">{profile.name}</span>
            </Link>
            <div className="flex items-center gap-2 ml-auto">
              <ThemeToggle />
              <button
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
                className="flex size-9 items-center justify-center rounded-full border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/5"
              >
                <Menu className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-[110] bg-[var(--background)]/95 backdrop-blur-xl flex flex-col p-6"
          >
            <div className="flex items-center justify-between mb-10">
              <span className="font-clash font-semibold">{profile.name}</span>
              <button
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="flex size-9 items-center justify-center rounded-full border border-black/10 dark:border-white/15"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {[...nav, ...navMore].map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-2xl border border-black/10 dark:border-white/10 px-5 py-4 font-outfit text-lg font-medium active:bg-neutral-100 dark:active:bg-white/5"
                  >
                    {l.label}
                    {"note" in l && typeof l.note === "string" ? (
                      <span className="block text-xs font-normal text-neutral-500 dark:text-white/40">
                        {l.note}
                      </span>
                    ) : null}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href={`mailto:${profile.email}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.35 }}
                className="book-call-pill mt-4 inline-flex items-center justify-center gap-2 rounded-full border px-5 py-4 text-base font-outfit"
              >
                Book Call
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
