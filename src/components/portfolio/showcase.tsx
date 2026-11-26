"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { profile, showcase, type ShowcaseProject } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  VENTURE SHOWCASE — "Crafting modern experiences / VENTURE           */
/*  SHOWCASE". Left: sticky project info beside a timeline rail with   */
/*  an avatar thumb that rides it while an orange→yellow gradient      */
/*  fills downward. Right: scrolling device mockups (two phone frames  */
/*  + a monitor frame) that swap the sticky content as they pass.      */
/* ------------------------------------------------------------------ */

/* ---------- generated screen art (no external images) ---------- */

function GlyphScreen({ p, contain = false }: { p: ShowcaseProject; contain?: boolean }) {
  return (
    <div className="relative w-full h-full bg-white dark:bg-white">
      <div
        className={`absolute inset-0 flex items-center justify-center`}
        style={{ background: `linear-gradient(150deg, ${p.thumb[0]}, ${p.thumb[1]})` }}
      >
        <span
          className="select-none font-black text-white/90"
          style={{ fontSize: "clamp(28px, 4.5vw, 72px)" }}
        >
          {p.glyph}
        </span>
        <span className="absolute bottom-2 left-2 rounded-full bg-black/45 px-2 py-0.5 font-geist-mono text-[7px] md:text-[8px] uppercase tracking-[0.14em] text-white/85">
          {p.name}
        </span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none mix-blend-overlay opacity-50" />
      {contain && <div className="absolute inset-0 bg-gradient-to-br from-white/6 via-transparent to-transparent" />}
    </div>
  );
}

/* CSS phone frame (side buttons, notch pill, white screen) — the card
   crops the phone at its bottom edge, matching the reference layout. */
function PhoneFrame({ p }: { p: ShowcaseProject }) {
  return (
    <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg h-44 sm:h-52 lg:h-60 bg-white dark:bg-[#141414]">
      <div className="relative w-[55%] max-w-[190px] mx-auto mt-4 sm:mt-5 aspect-[9/19]">
        {/* shell runs past the card edge and is cropped */}
        <div className="absolute inset-0 rounded-[18px] sm:rounded-[22px] bg-neutral-900 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)]" />
        {/* side buttons */}
        <div className="absolute top-[18%] -left-[1.5px] w-[3px] h-[8%] rounded-l-sm bg-neutral-700" />
        <div className="absolute top-[30%] -left-[1.5px] w-[3px] h-[12%] rounded-l-sm bg-neutral-700" />
        <div className="absolute top-[25%] -right-[1.5px] w-[3px] h-[15%] rounded-r-sm bg-neutral-700" />
        {/* speaker pill */}
        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-2.5 sm:h-3 bg-black rounded-full z-20" />
        {/* screen */}
        <div className="absolute inset-x-[3.5%] top-[9%] bottom-0 bg-white rounded-b-[14px] sm:rounded-b-[18px] overflow-hidden">
          <GlyphScreen p={p} contain />
        </div>
      </div>
    </div>
  );
}

/* CSS monitor frame (bezel, camera notch, foot bar) */
function MonitorFrame({ p }: { p: ShowcaseProject }) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <div className="relative w-full aspect-[16/10] bg-[#1a1a1a] rounded-lg sm:rounded-xl shadow-2xl p-[1.5%] sm:p-[1.2%] ring-1 ring-white/10 transform-gpu">
        <div className="relative w-full h-full bg-black rounded-md sm:rounded-lg overflow-hidden ring-1 ring-white/5">
          {/* camera notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[14%] sm:w-[12%] h-[6%] sm:h-[7%] bg-black rounded-b-md sm:rounded-b-lg z-20 flex items-end justify-center pb-1 border-b border-x border-white/10 shadow-sm">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#111] ring-1 ring-white/20 opacity-80 shadow-inner" />
            <div className="absolute right-[25%] top-[50%] w-0.5 h-0.5 rounded-full bg-blue-900/40" />
          </div>
          <div className="relative w-full h-full bg-white overflow-hidden">
            <GlyphScreen p={p} />
          </div>
        </div>
        <div className="absolute bottom-[-2px] left-1/2 -translate-x-1/2 w-[20%] h-[3px] bg-[#333] rounded-b-lg opacity-80" />
      </div>
    </div>
  );
}

/* full project frame: two phones beside a monitor (desktop), monitor only (mobile) */
function ProjectFrame({ p }: { p: ShowcaseProject }) {
  return (
    <div className="relative w-full h-full">
      <div className="hidden sm:grid sm:grid-cols-[minmax(160px,28%)_minmax(0,1fr)] lg:grid-cols-[minmax(200px,262px)_minmax(400px,1fr)] gap-3 sm:gap-4 lg:gap-5 h-full justify-center w-full">
        <div className="flex flex-col gap-4 lg:gap-[30px]">
          <PhoneFrame p={p} />
          <div className="hidden lg:block">
            <PhoneFrame p={p} />
          </div>
        </div>
        <div className="h-full">
          <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg h-full">
            <div className="p-3 sm:p-4 lg:p-5 h-full flex items-center justify-center">
              <MonitorFrame p={p} />
            </div>
          </div>
        </div>
      </div>
      <div className="sm:hidden aspect-[16/10]">
        <div className="relative rounded-xl overflow-hidden shadow-lg h-full">
          <div className="p-3 h-full flex items-center justify-center">
            <MonitorFrame p={p} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* check icon for bullets, colored per project accent */
function BulletCheck({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="mt-0.5 mr-2 size-4 lg:size-5 shrink-0 rounded-full p-0.5"
      style={{ backgroundColor: `${color}33` }}
    >
      <path
        d="M20 6 9 17l-5-5"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Showcase() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.5", "end 0.5"],
  });

  const thumbTop = useTransform(scrollYProgress, [0, 1], ["1.5%", "93%"]);
  const fillScale = useTransform(scrollYProgress, [0, 1], [0.001, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      showcase.length - 1,
      Math.max(0, Math.round(v * (showcase.length - 1)))
    );
    setActive((prev) => (prev === idx ? prev : idx));
  });

  const p = showcase[active];

  return (
    <section
      id="work"
      className="w-full min-h-screen flex flex-col justify-start items-center z-20 font-outfit px-4 sm:px-6 lg:px-4 py-12 sm:py-16 lg:pt-16 pb-24 sm:pb-32 lg:pb-[200px]"
    >
      {/* section header */}
      <div className="w-full text-center mb-6 sm:mb-8 md:mb-12 relative pt-8 sm:pt-16 md:pt-28 pb-10 sm:pb-16 md:pb-20">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 sm:w-75 sm:h-75 md:w-100 md:h-100 opacity-20 pointer-events-none"
        >
          <div className="absolute inset-0 rounded-full bg-linear-to-r from-purple-500/30 to-blue-500/30 blur-[60px] animate-pulse" />
        </div>
        <div className="relative flex flex-col items-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-xs sm:text-sm uppercase tracking-wider text-neutral-500 dark:text-gray-300 mb-1 sm:mb-2"
          >
            Crafting modern experiences
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
            className="flex items-center"
          >
            <h2 className="font-outfit font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-neutral-900 dark:text-white">
              VENTURE
            </h2>
            <h2 className="work-text ml-1.5 sm:ml-2 md:ml-3 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
              SHOWCASE
            </h2>
          </motion.div>
        </div>
      </div>

      {/* body */}
      <div className="flex flex-col w-full lg:max-w-[1488.8px]">
        <div className="flex flex-col lg:flex-row w-full relative gap-12 lg:gap-0">
          {/* ---------- left: sticky info + timeline rail ---------- */}
          <div className="hidden lg:block lg:w-[40%] xl:w-[35%] lg:min-w-[340px] relative lg:pr-14">
            {/* rail */}
            <div aria-hidden="true" className="absolute -right-2 top-0 h-full w-8 z-10">
              <div className="relative h-full w-full">
                <div className="rail-track">
                  <motion.div
                    className="absolute inset-0 w-full origin-top rounded-full bg-gradient-to-t from-orange-600 from-[0%] via-yellow-500 via-[10%] to-transparent"
                    style={{ scaleY: fillScale }}
                  />
                </div>
                <motion.div
                  className="absolute -right-0.5 z-10 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-white dark:border-neutral-900 bg-white dark:bg-neutral-900 shadow-md font-geist-mono text-[10px] font-semibold text-neutral-900 dark:text-white"
                  style={{ top: thumbTop, translateY: "-50%" }}
                >
                  {profile.firstName.slice(0, 2).toUpperCase()}
                </motion.div>
              </div>
            </div>

            {/* sticky info card */}
            <div className="sticky top-24 z-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="flex w-full h-auto lg:h-[400px] relative"
                >
                  <div className="flex flex-col items-start w-full">
                    <div className="flex items-center">
                      <span
                        aria-hidden="true"
                        className="my-4 mr-4 h-1 w-5 rounded-full flex-shrink-0"
                        style={{ background: p.accent }}
                      />
                      <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white font-outfit leading-tight">
                        {p.name}
                      </h3>
                    </div>
                    <p className="my-3 text-sm lg:text-base font-light text-neutral-600 dark:text-gray-300 font-outfit leading-relaxed max-w-prose">
                      {p.description}
                    </p>
                    <ul className="mt-2 lg:mt-4 flex flex-col gap-y-2 text-sm lg:text-base text-neutral-600 dark:text-gray-200/85">
                      {p.bullets.map((b) => (
                        <li key={b} className="flex items-start text-sm font-outfit">
                          <BulletCheck color={p.accent} />
                          <span className="leading-tight">{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 lg:mt-8 flex flex-wrap gap-2 lg:gap-3">
                      {p.tags.map((t) => (
                        <span key={t} className="mono-chip text-xs lg:text-sm">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ background: p.accent }}
                          />
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={p.href ?? "#"}
                      className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 dark:text-white"
                    >
                      Visit
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* ---------- right: scrolling device mockups ---------- */}
          <div
            ref={listRef}
            className="flex flex-col gap-8 sm:gap-10 lg:gap-y-24 w-full lg:flex-1 lg:min-w-0"
          >
            {showcase.map((proj, i) => (
              <motion.div
                key={proj.name}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="w-full"
              >
                <div className="flex flex-col w-full lg:max-w-[865px]">
                  <a
                    href={proj.href ?? "#"}
                    className="project-frame group relative block w-full lg:max-w-[865px] lg:h-auto lg:min-h-[350px]"
                    aria-label={`${proj.name} — ${proj.status}`}
                  >
                    <ProjectFrame p={proj} />
                  </a>

                  {/* mobile info block */}
                  <div className="mt-4 sm:mt-5 p-4 sm:p-5 bg-neutral-100 dark:bg-white/5 rounded-xl sm:rounded-2xl border border-black/10 dark:border-white/10 lg:hidden">
                    <div className="flex items-center mb-2 sm:mb-3">
                      <span
                        aria-hidden="true"
                        className="mr-2 sm:mr-3 h-1 w-5 sm:w-6 rounded-full"
                        style={{ background: proj.accent }}
                      />
                      <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900 dark:text-white font-outfit">
                        {proj.name}
                      </h3>
                    </div>
                    <p className="text-neutral-600 dark:text-gray-300 mb-3 sm:mb-4 leading-relaxed font-outfit text-sm sm:text-base">
                      {proj.description}
                    </p>
                    <ul className="list-none p-0 mb-4 sm:mb-5">
                      {proj.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start mb-1.5 sm:mb-2 text-neutral-600 dark:text-gray-300 text-xs sm:text-sm font-outfit"
                        >
                          <span className="mr-1.5 sm:mr-2 mt-0.5 shrink-0">
                            <BulletCheck color={proj.accent} />
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {proj.tags.map((t) => (
                        <span key={t} className="mono-chip text-xs sm:text-sm">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ background: proj.accent }}
                          />
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* see more projects */}
        <div className="w-full flex justify-center items-center py-6 pb-16 sm:py-8 sm:pb-20 lg:py-20 lg:pb-20">
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            href="https://github.com/yourname"
            target="_blank"
            rel="noreferrer"
            className="group flex w-fit items-center justify-center gap-2 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors duration-300 font-outfit"
          >
            See more projects
            <span className="size-6 overflow-hidden rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 transition-colors duration-500 group-hover:bg-black/10 dark:group-hover:bg-white/10">
              <span className="flex w-12 -translate-x-1/2 transition-transform duration-500 ease-in-out group-hover:translate-x-0">
                <span className="flex size-6">
                  <ArrowRight className="m-auto size-3.5" aria-hidden="true" />
                </span>
                <span className="flex size-6">
                  <ArrowRight className="m-auto size-3.5" aria-hidden="true" />
                </span>
              </span>
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
