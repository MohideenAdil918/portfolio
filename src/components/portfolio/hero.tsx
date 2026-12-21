"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useContent, useUi } from "./lang-provider";

/* ------------------------------------------------------------------ */
/*  Hero — giant name slides up fast (expo.out, 0.55s) with immediate  */
/*  first-paint visibility, crisp staggered taglines, interactive      */
/*  mouse-X letter-spacing, spin-border pill, and location + role row. */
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

export function Hero() {
  const { profile } = useContent();
  const t = useUi();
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
      className="relative h-[100dvh] w-full bg-neutral-50 dark:bg-[#000000] overflow-hidden flex flex-col justify-between pt-24 pb-12 px-5 sm:px-12"
    >
      <div className="w-full" />

      <div className="absolute top-32 md:top-28 left-1/2 -translate-x-1/2 z-20">
      </div>

      {/* name + tagline */}
      <div className="flex flex-col items-center justify-center w-full z-10">
        <motion.div
          className="name-container gsap-hero-title select-none"
          initial={{ y: 24, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0, ease: EXPO_OUT }}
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
            {profile.lastName}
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
              initial={{ y: 14, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.06 + i * 0.06, ease: EXPO_OUT }}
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
      <div className="w-full flex justify-between items-end gap-4 z-30 pointer-events-none" style={{ marginBottom: "1rem" }}>
        <div className="flex flex-col items-center gap-3 pointer-events-auto">
          <LocationIcon size={20} />
          <div
            className="text-xs md:text-sm tracking-wider uppercase text-center font-clash"
          >
            <span className="text-neutral-900 dark:text-white font-medium">
              {t.basedIn(profile.location)}
            </span>
            <br />
            <span className="text-neutral-500 dark:text-white/50">{profile.locationCountry}</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 pointer-events-auto">
          <StackIcon size={20} />
          <div className="text-xs md:text-sm tracking-wider uppercase text-center font-clash">
            <span className="text-neutral-900 dark:text-white font-medium">{profile.role}</span>
            <br />
            <span className="text-neutral-500 dark:text-white/50">{profile.roleSuffix}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
