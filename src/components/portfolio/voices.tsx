"use client";

import { motion } from "framer-motion";
import { voices, voicesIntro, type Voice } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  WHAT OTHERS SAY — "The Voices Behind": heading exactly like the    */
/*  reference (plain + colorful Nyght italic), then a tall masked      */
/*  wall of testimonial cards scrolling in three vertical columns.     */
/* ------------------------------------------------------------------ */

function QuoteCard({ v }: { v: Voice }) {
  return (
    <figure className="w-[320px] sm:w-[380px] shrink-0 rounded-2xl bg-white dark:bg-[#111113] ring-1 ring-black/10 dark:border dark:border-white/10 dark:ring-0 p-6 shadow-sm dark:shadow-none flex flex-col">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 mb-3 opacity-70" style={{ color: v.hue }} fill="currentColor">
        <path d="M10 7H6.5C6.5 5.6 7.6 4.5 9 4.5V3C6.8 3 5 4.8 5 7v6h5V7Zm9 0h-3.5c0-1.4 1.1-2.5 2.5-2.5V3c-2.2 0-4 1.8-4 4v6h5V7Z" />
        <path d="M10 13H5v4c0 2.2 1.8 4 4 4h1V13Zm9 0h-5v4c0 2.2 1.8 4 4 4h1V13Z" opacity="0.35" />
      </svg>
      <blockquote className="t-serif-accent text-lg leading-snug text-neutral-900 dark:text-white flex-1">
        {v.quote}
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 items-center justify-center rounded-full text-[11px] font-bold text-white shrink-0"
          style={{ background: `linear-gradient(135deg, ${v.hue}, ${v.hue}88)` }}
        >
          {v.name.split(" ").map((w) => w[0]).join("")}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-semibold text-neutral-900 dark:text-white">{v.name}</span>
          <span className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            {v.role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function Column({ items, duration, reverse = false }: { items: Voice[]; duration: string; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div
      className={`marquee-col ${reverse ? "reverse" : ""}`}
      style={{ "--duration": duration, "--gap": "1.25rem" } as React.CSSProperties}
    >
      {doubled.map((v, i) => (
        <QuoteCard key={`${v.name}-${i}`} v={v} />
      ))}
    </div>
  );
}

export function Voices() {
  const colA = [voices[0], voices[1]];
  const colB = [voices[2], voices[3]];
  const colC = [voices[1], voices[0]];

  return (
    <section id="voices" className="relative w-full z-30 py-16 md:py-24 bg-neutral-50 dark:bg-black">
      <div className="text-center mb-12 md:mb-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="mb-3 text-xs font-outfit tracking-widest text-neutral-500 dark:text-white/70 uppercase md:text-sm">
            {voicesIntro.eyebrow}
          </p>
          <h2 className="font-medium tracking-tight text-2xl sm:text-4xl md:text-5xl xl:text-6xl">
            <span className="text-neutral-900 dark:text-white font-semibold font-outfit">
              {voicesIntro.headingPlain}{" "}
            </span>
            <span className="text-colorfull animate-gradient-x font-nyght tracking-wide">
              {voicesIntro.headingAccent}
            </span>
          </h2>
        </motion.div>
      </div>

      {/* masked 3-column wall */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: EASE }}
        className="h-[700px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
      >
        <div className="mx-auto flex max-w-6xl justify-center gap-5 px-4 h-full">
          <div className="pt-0">
            <Column items={colA} duration="44s" />
          </div>
          <div className="hidden sm:block -mt-16">
            <Column items={colB} duration="52s" reverse />
          </div>
          <div className="hidden lg:block mt-8">
            <Column items={colC} duration="48s" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
