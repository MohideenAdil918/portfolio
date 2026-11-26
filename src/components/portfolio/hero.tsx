"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { profile } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  Hero, parthh.in-style: full-viewport type-first statement —        */
/*  spinning conic badge, giant name, tracked tagline + serif italic   */
/*  impact line, location and role pinned to the bottom corners.       */
/* ------------------------------------------------------------------ */

export function Hero() {
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 34 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  return (
    <section
      id="top"
      className="relative h-[100dvh] w-full overflow-hidden flex flex-col justify-between bg-neutral-50 dark:bg-black"
      style={{ padding: "6rem clamp(1.25rem, 3vw, 3rem) 2.5rem clamp(1.25rem, 3vw, 3rem)" }}
    >
      {/* soft glow backdrop */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] opacity-25 dark:opacity-20 pointer-events-none"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violetglow/30 to-blueglow/30 blur-[90px]" />
      </div>

      {/* availability pill with spinning conic border */}
      <div className="absolute top-24 md:top-24 left-1/2 -translate-x-1/2 z-20">
        <motion.a
          {...rise(0.35)}
          href="#contact"
          className="x-pill group"
          aria-label="Availability — get in touch"
        >
          <span aria-hidden="true" className="x-pill-spin absolute inset-[-200%]" />
          <span
            aria-hidden="true"
            className="absolute inset-px rounded-full bg-white dark:bg-neutral-950"
          />
          <span className="relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap text-neutral-600 dark:text-white/60 transition-colors duration-200 group-hover:text-neutral-900 dark:group-hover:text-white">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
            </span>
            {profile.availability}
            <ArrowRight className="h-3 w-3 opacity-40 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5" />
          </span>
        </motion.a>
      </div>

      {/* name + tagline */}
      <div className="flex flex-1 flex-col items-center justify-center w-full z-10 text-center">
        <div className="overflow-hidden select-none">
          <motion.h1
            initial={{ y: "108%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
            className="text-[16vw] font-black leading-[0.94] text-neutral-900 dark:text-white tracking-[-0.05em] uppercase"
          >
            {profile.name.split(" ")[0]}
          </motion.h1>
        </div>
        <div className="mt-8 space-y-4">
          <motion.p
            {...rise(0.55)}
            className="text-sm md:text-xl tracking-[0.4em] uppercase text-neutral-500 dark:text-white/40 px-4"
          >
            {profile.taglineSmall}
          </motion.p>
          <motion.p
            {...rise(0.7)}
            className="t-serif-accent text-4xl md:text-7xl text-neutral-900 dark:text-white lowercase leading-tight"
          >
            {profile.taglineSerif}
          </motion.p>
        </div>
      </div>

      {/* bottom row: location / role */}
      <div className="w-full flex justify-between items-end z-30">
        <motion.div {...rise(0.9)} className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-green-600/10 dark:bg-green-500/15 ring-1 ring-green-600/30">
            <MapPin className="h-4 w-4 text-green-600" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[9px] tracking-[0.3em] uppercase text-neutral-500 dark:text-white/40">
              Based in
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.12em] text-neutral-900 dark:text-white">
              {profile.location}
            </span>
          </span>
        </motion.div>
        <motion.div {...rise(1)} className="hidden sm:flex flex-col items-end text-right leading-tight">
          <span className="text-[9px] tracking-[0.3em] uppercase text-neutral-500 dark:text-white/40">
            Currently
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-neutral-900 dark:text-white">
            {profile.role}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
