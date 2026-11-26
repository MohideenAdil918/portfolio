"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profile } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  Hero — full-viewport type-first statement: spinning conic badge,   */
/*  giant first name, tracked tagline + serif italic impact line,      */
/*  and gradient icons with location / role pinned to the corners.     */
/* ------------------------------------------------------------------ */

function GradientLocationIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="hero-loc-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8000" />
          <stop offset="50%" stopColor="#ff00cc" />
          <stop offset="100%" stopColor="#0044ff" />
        </linearGradient>
      </defs>
      <path
        d="M12 21s-6.5-5.4-6.5-10.2A6.5 6.5 0 0 1 12 4.3a6.5 6.5 0 0 1 6.5 6.5C18.5 15.6 12 21 12 21Z"
        fill="url(#hero-loc-g)"
      />
      <circle cx="12" cy="10.6" r="2.4" fill="#fff" opacity="0.92" />
    </svg>
  );
}

function GradientStackIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="hero-stack-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8000" />
          <stop offset="50%" stopColor="#ff00cc" />
          <stop offset="100%" stopColor="#0044ff" />
        </linearGradient>
      </defs>
      <path d="M12 3 3 8l9 5 9-5-9-5Z" fill="url(#hero-stack-g)" />
      <path d="m3 12 9 5 9-5" fill="none" stroke="url(#hero-stack-g)" strokeWidth="2" strokeLinejoin="round" />
      <path d="m3 16 9 5 9-5" fill="none" stroke="url(#hero-stack-g)" strokeWidth="2" strokeLinejoin="round" opacity="0.6" />
    </svg>
  );
}

export function Hero() {
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 34 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  const blurIn = (delay: number) => ({
    initial: { opacity: 0, y: 20, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section
      id="top"
      className="relative h-[100dvh] w-full overflow-hidden flex flex-col justify-between bg-neutral-50 dark:bg-black"
    >
      {/* availability pill with spinning conic border */}
      <div className="absolute top-32 md:top-28 left-1/2 -translate-x-1/2 z-20">
        <a
          href="#contact"
          className="x-pill group animate-fade-up"
          aria-label="Availability — get in touch"
        >
          <span aria-hidden="true" className="x-pill-spin absolute inset-[-200%]" />
          <span
            aria-hidden="true"
            className="absolute inset-px rounded-full bg-white dark:bg-neutral-950"
          />
          <span className="relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap text-neutral-600 dark:text-white/60 transition-colors duration-200 group-hover:text-neutral-900 dark:group-hover:text-white">
            {profile.availability}
            <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 text-neutral-900 dark:text-white" aria-hidden="true" />
            <ArrowRight
              className="h-3 w-3 fill-current opacity-40 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </a>
      </div>

      {/* name + tagline */}
      <div className="flex flex-col items-center justify-center w-full z-10 flex-1">
        <div className="name-container select-none overflow-hidden">
          <motion.h1
            initial={{ y: "108%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
            className="text-[16vw] font-black leading-none text-neutral-900 dark:text-white tracking-[-0.05em] uppercase"
          >
            {profile.firstName}
          </motion.h1>
        </div>
        <div className="mt-8 text-center space-y-4">
          <motion.p
            {...blurIn(0.55)}
            className="tagline-part text-sm md:text-xl tracking-[0.4em] uppercase text-neutral-500 dark:text-white/40 px-4"
          >
            {profile.taglineSmall}
          </motion.p>
          <motion.p
            {...blurIn(0.72)}
            className="tagline-part t-serif-accent text-4xl md:text-7xl text-neutral-900 dark:text-white lowercase leading-tight"
          >
            {profile.taglineSerif}
          </motion.p>
        </div>
      </div>

      {/* bottom corners: stacked icon + text */}
      <div className="w-full flex justify-between items-end z-30 pointer-events-none px-6 md:px-10 pb-20 md:pb-6 gap-4">
        <motion.div {...rise(0.9)} className="flex flex-col items-center gap-2 md:gap-3">
          <GradientLocationIcon className="h-5 w-5 md:h-7 md:w-7" />
          <div className="text-[10px] md:text-sm tracking-wider uppercase text-center leading-snug">
            <span className="text-neutral-900 dark:text-white font-medium">
              BASED IN {profile.location}
            </span>
            <span className="text-neutral-500 dark:text-white/50"> {profile.locationCountry}</span>
          </div>
        </motion.div>
        <motion.div {...rise(1)} className="flex flex-col items-center gap-2 md:gap-3">
          <GradientStackIcon className="h-5 w-5 md:h-7 md:w-7" />
          <div className="text-[10px] md:text-sm tracking-wider uppercase text-center leading-snug">
            <span className="text-neutral-900 dark:text-white font-medium">Full Stack Dev,</span>
            <span className="text-neutral-500 dark:text-white/50"> & DESIGNER</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
