"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { profile, socials } from "@/lib/data";

/* ------------------------------------------------------------------ */
/*  Hero — 1:1 with parthh.in: giant name slides up (expo.out, 2s),    */
/*  tagline parts stagger in with a blur filter, the name's letter     */
/*  spacing reacts to the mouse X, a spin-border pill floats on top,   */
/*  and a bottom interface shows location + role with gradient icons.  */
/* ------------------------------------------------------------------ */

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

/* gradient location pin icon */
function LocationIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hero-pin-g" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>
      <path
        d="M12 21s-7-5.1-7-11a7 7 0 1 1 14 0c0 5.9-7 11-7 11z"
        fill="url(#hero-pin-g)"
      />
      <circle cx="12" cy="10" r="2.6" fill="#fff" fillOpacity="0.9" />
    </svg>
  );
}

/* gradient app-stack icon (same path as the original app-stack mask) */
function StackIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hero-stack-g" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <path
        d="M6.5 9.85C6.5 8.81 6.5 8.29 6.65 7.83c.14-.41.36-.78.65-1.1.33-.35.79-.6 1.7-1.1l3.76-2.05c1.56-.85 2.34-1.28 2.98-1.2.55.07 1.06.37 1.38.82.37.52.37 1.41.37 3.19v7.76c0 1.04 0 1.56-.15 2.02-.14.41-.36.79-.66 1.1-.33.35-.78.6-1.69 1.1l-3.77 2.05c-1.55.85-2.34 1.28-2.97 1.2-.56-.07-1.06-.36-1.39-.82-.37-.52-.37-1.41-.37-3.18V9.85z"
        fill="url(#hero-stack-g)"
      />
    </svg>
  );
}

/* pill with a rotating conic-gradient border */
function XFollowPill() {
  return (
    <a
      href={socials.find((s) => s.label === "GitHub")?.href ?? "https://github.com"}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit GitHub profile"
      className="x-pill group relative inline-flex rounded-full p-px overflow-hidden animate-fade-up no-underline"
    >
      <span
        aria-hidden="true"
        className="absolute inset-[-200%] animate-spin-border"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0%, transparent 30%, #ff8000 42%, #ff00cc 55%, #0044ff 65%, transparent 70%, transparent 100%)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-px rounded-full bg-white dark:bg-neutral-950"
      />
      <span className="relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-neutral-600 dark:text-white/60 transition-colors duration-200 group-hover:text-neutral-900 dark:group-hover:text-white">
        <span>Open source work</span>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-3.5 w-3.5 flex-shrink-0 text-neutral-900 dark:text-white"
          fill="currentColor"
        >
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.66.41.35.77 1.05.77 2.12v3.15c0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
        </svg>
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="h-3 w-3 fill-current opacity-40 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5"
        >
          <path
            fillRule="evenodd"
            d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06z"
          />
        </svg>
      </span>
    </a>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  /* letter-spacing tracks the mouse X: -0.05em → ±0.1em offset */
  const mx = useMotionValue(0);
  const smooth = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.4 });
  const letterSpacing = useTransform(smooth, (v) => `${-0.05 + Math.abs(v * 0.001)}em`);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let raf: number | null = null;
    const onMove = (e: MouseEvent) => {
      if (raf !== null) return;
      raf = requestAnimationFrame(() => {
        const nx = e.clientX / window.innerWidth - 0.5;
        mx.set(nx * 100);
        raf = null;
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, [mx]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100dvh] w-full bg-neutral-50 dark:bg-[#000000] overflow-hidden flex flex-col justify-between"
      style={{ padding: "6rem 3rem 3rem 3rem" }}
    >
      <div className="w-full" />

      <div className="absolute top-32 md:top-28 left-1/2 -translate-x-1/2 z-20">
        <XFollowPill />
      </div>

      {/* name + tagline */}
      <div className="flex flex-col items-center justify-center w-full z-10">
        <motion.div
          className="name-container gsap-hero-title select-none"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 2, delay: 0.3, ease: EXPO_OUT }}
          onAnimationComplete={() => {
            sectionRef.current
              ?.querySelectorAll(".name-container")
              .forEach((el) => el.classList.add("gsap-animated"));
          }}
        >
          <motion.h1
            style={{ letterSpacing }}
            className="text-[16vw] font-black leading-none text-neutral-900 dark:text-white tracking-[-0.05em] uppercase"
          >
            {profile.firstName}
          </motion.h1>
        </motion.div>

        <div className="mt-8 text-center space-y-4">
          {[
            <p
              key="tag-small"
              className="tagline-part gsap-hero-tagline text-sm md:text-xl tracking-[0.4em] uppercase text-neutral-500 dark:text-white/40"
            >
              {profile.taglineSmall}
            </p>,
            <p
              key="tag-serif"
              className="tagline-part gsap-hero-tagline font-nyght text-4xl md:text-7xl italic text-neutral-900 dark:text-white lowercase leading-tight"
            >
              {profile.taglineSerif}
            </p>,
          ].map((child, i) => (
            <motion.div
              key={i}
              className="contents"
              initial={{ y: 20, opacity: 0, filter: "blur(8px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.5, delay: 1.1 + i * 0.2, ease: EXPO_OUT }}
              onAnimationComplete={() => {
                sectionRef.current
                  ?.querySelectorAll(".tagline-part")
                  .forEach((el) => el.classList.add("gsap-animated"));
              }}
            >
              {child}
            </motion.div>
          ))}
        </div>
      </div>

      {/* bottom interface */}
      <div className="w-full flex justify-between items-end z-30 pointer-events-none" style={{ marginBottom: "1rem" }}>
        <div className="flex flex-col items-center gap-3 pointer-events-auto">
          <LocationIcon size={20} />
          <div
            className="text-xs md:text-sm tracking-wider uppercase text-center font-clash"
          >
            <span className="text-neutral-900 dark:text-white font-medium">
              BASED IN {profile.location},
            </span>
            <br />
            <span className="text-neutral-500 dark:text-white/50">{profile.locationCountry}</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 pointer-events-auto">
          <StackIcon size={20} />
          <div className="text-xs md:text-sm tracking-wider uppercase text-center font-clash">
            <span className="text-neutral-900 dark:text-white font-medium">Full Stack Dev,</span>
            <br />
            <span className="text-neutral-500 dark:text-white/50">{profile.roleSuffix}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
