"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { showcase, type ShowcaseProject } from "@/lib/data";
import { EASE } from "./motion-primitives";
import { StatusPill } from "./header";

/* ------------------------------------------------------------------ */
/*  VENTURE SHOWCASE — the parthh.in signature section. Projects run   */
/*  down the page beside a timeline rail; an avatar thumb slides       */
/*  along the rail as you scroll, an orange→yellow gradient fills it,  */
/*  and a sticky preview card on the left mirrors the active project.  */
/* ------------------------------------------------------------------ */

/* Faux browser screenshot with gradient + glyph (no external images). */
function MockShot({ p }: { p: ShowcaseProject }) {
  return (
    <div className="overflow-hidden rounded-xl ring-1 ring-black/10 dark:ring-white/10 bg-white dark:bg-[#111] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)]">
      <div className="flex items-center gap-1.5 border-b border-black/5 dark:border-white/10 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
        <span className="ml-2 flex-1 truncate rounded-full bg-neutral-100 dark:bg-white/5 px-2.5 py-1 font-geist-mono text-[9px] text-neutral-400">
          {p.name.toLowerCase().replace(/\s+/g, "")}.app
        </span>
      </div>
      <div
        className="relative flex aspect-[16/10] items-center justify-center"
        style={{ background: `linear-gradient(150deg, ${p.thumb[0]}, ${p.thumb[1]})` }}
      >
        <span className="select-none font-black text-white/90" style={{ fontSize: "clamp(40px,7vw,96px)" }}>
          {p.glyph}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/40 px-2.5 py-1 font-geist-mono text-[9px] uppercase tracking-[0.14em] text-white/80">
          {p.name}
        </span>
        <Star
          className="absolute right-4 top-4 h-5 w-5 text-white/70"
          color="#ffffff"
        />
      </div>
    </div>
  );
}

function Star({ className, color }: { className?: string; color: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 1.8 L14.6 9.4 L22.2 12 L14.6 14.6 L12 22.2 L9.4 14.6 L1.8 12 L9.4 9.4 Z"
        fill={color}
      />
    </svg>
  );
}

export function Showcase() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.55", "end 0.55"],
  });

  const thumbTop = useTransform(scrollYProgress, [0, 1], ["1%", "92%"]);
  const fillScale = useTransform(scrollYProgress, [0, 1], [0.001, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      showcase.length - 1,
      Math.max(0, Math.round(v * (showcase.length - 1)))
    );
    setActive((prev) => (prev === idx ? prev : idx));
  });

  return (
    <section
      id="work"
      className="relative w-full overflow-hidden bg-neutral-50 dark:bg-black py-16 sm:py-24 lg:pb-40"
    >
      {/* section header */}
      <div className="wrap relative text-center mb-10 sm:mb-14 pt-6 sm:pt-10">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 opacity-20 pointer-events-none"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violetglow/30 to-blueglow/30 blur-[60px] animate-pulse" />
        </div>
        <div className="relative flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="t-eyebrow text-neutral-500 dark:text-neutral-400 mb-3"
          >
            Crafting modern experiences
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
            className="flex items-baseline gap-3 flex-wrap justify-center"
          >
            <h2 className="font-bold text-4xl sm:text-5xl lg:text-7xl text-neutral-900 dark:text-white tracking-tight">
              VENTURE
            </h2>
            <h2 className="t-serif-accent text-colorfull animate-gradient-x text-4xl sm:text-5xl lg:text-7xl">
              SHOWCASE
            </h2>
          </motion.div>
        </div>
      </div>

      {/* body: sticky preview + project list with rail */}
      <div className="wrap">
        <div className="flex flex-col lg:flex-row w-full gap-12 lg:gap-16">
          {/* sticky preview (desktop) */}
          <div className="hidden lg:block lg:w-[42%]">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={showcase[active].name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <MockShot p={showcase[active]} />
                  <div className="mt-5 flex items-center justify-between">
                    <StatusPill
                      label={showcase[active].status}
                      color={showcase[active].accent}
                    />
                    <a
                      href={showcase[active].href ?? "#"}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 dark:text-white"
                    >
                      Visit
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                  <p className="mt-4 t-micro text-neutral-500 dark:text-neutral-400">
                    {String(active + 1).padStart(2, "0")} /{" "}
                    {String(showcase.length).padStart(2, "0")} — {showcase[active].name}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* project list + rail */}
          <div className="relative flex-1 min-w-0">
            <div ref={listRef} className="flex flex-col gap-16 sm:gap-24 pr-8 lg:pr-12">
              {showcase.map((p, i) => (
                <motion.article
                  key={p.name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, ease: EASE }}
                  className="relative"
                >
                  {/* mobile mock */}
                  <div className="lg:hidden mb-6">
                    <MockShot p={p} />
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-1 w-6 shrink-0 rounded-full bg-red-600"
                    />
                    <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white tracking-tight">
                      {p.name}
                    </h3>
                    <span className="ml-auto font-geist-mono text-[10px] text-neutral-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-4 t-sm text-neutral-600 dark:text-neutral-400 max-w-xl">
                    {p.description}
                  </p>

                  <ul className="mt-5 flex flex-col gap-2.5">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 t-sm text-neutral-700 dark:text-neutral-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="mono-chip">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: p.accent }}
                        />
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>

            {/* timeline rail */}
            <div
              aria-hidden="true"
              className="absolute -right-1 lg:-right-3 top-0 h-full w-8 z-10"
            >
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
                  AM
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* footer link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mt-16 flex justify-center"
        >
          <a
            href="https://github.com/yourname"
            target="_blank"
            rel="noreferrer"
            className="x-pill group"
          >
            <span aria-hidden="true" className="x-pill-spin absolute inset-[-200%]" />
            <span aria-hidden="true" className="absolute inset-px rounded-full bg-white dark:bg-neutral-950" />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-neutral-600 dark:text-white/70 transition-colors group-hover:text-neutral-900 dark:group-hover:text-white">
              See more projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
