"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { journeyIntro, journeySteps, toolbox } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  THE JOURNEY — borrowed element from the adhivishnu reference:      */
/*  a scroll-drawn winding road with five stops, restyled dark &       */
/*  monochrome with an orange→yellow gradient stroke. Toolbox chips   */
/*  ride along at the bottom.                                          */
/* ------------------------------------------------------------------ */

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.82", "end 0.4"],
  });
  const draw = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-neutral-50 dark:bg-black"
      ref={ref}
    >
      <div className="absolute inset-0 grid-texture dark:opacity-100 opacity-0" aria-hidden="true" />
      <div className="wrap band relative">
        {/* heading */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="t-eyebrow text-neutral-500 dark:text-neutral-400 mb-3"
          >
            {journeyIntro.eyebrow}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
            className="t-heading-lg text-neutral-900 dark:text-white"
          >
            <span className="font-bold">{journeyIntro.headingPlain}</span>{" "}
            <span className="t-serif-accent text-colorfull animate-gradient-x">
              {journeyIntro.headingAccent}
            </span>
          </motion.h2>
        </div>

        {/* road */}
        <div className="relative mx-auto max-w-4xl">
          <svg
            viewBox="0 0 420 300"
            fill="none"
            className="w-full h-auto"
            aria-hidden="true"
          >
            {/* base track */}
            <path
              d="M40 60 C 110 60 130 130 210 130 S 320 200 380 200 S 330 260 250 260 S 120 250 60 250"
              stroke="currentColor"
              className="text-neutral-200 dark:text-neutral-800"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* scroll-drawn gradient road */}
            <motion.path
              d="M40 60 C 110 60 130 130 210 130 S 320 200 380 200 S 330 260 250 260 S 120 250 60 250"
              stroke="url(#journey-gradient)"
              strokeWidth="5"
              strokeLinecap="round"
              className="road-draw"
              style={{ pathLength: draw }}
            />
            <defs>
              <linearGradient id="journey-gradient" x1="40" y1="60" x2="380" y2="260" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ff8000" />
                <stop offset="0.5" stopColor="#ff00cc" />
                <stop offset="1" stopColor="#0044ff" />
              </linearGradient>
            </defs>
          </svg>

          {/* stops */}
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {journeySteps.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.55, ease: EASE, delay: i * 0.08 }}
                className="rounded-xl bg-white dark:bg-[#111] ring-1 ring-black/10 dark:ring-white/10 p-4 shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.8)] dark:shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.2)]"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-full font-geist-mono text-[10px] font-semibold text-white"
                    style={{
                      background: `linear-gradient(135deg, #ff8000, #ff00cc)`,
                    }}
                  >
                    {s.n}
                  </span>
                  <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-neutral-900 dark:text-white">
                    {s.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {s.note}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* toolbox */}
        <div className="mt-14 text-center">
          <p className="t-micro text-neutral-500 dark:text-neutral-400 mb-4">
            AI tools I work with
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {toolbox.map((t, i) => (
              <motion.span
                key={t.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: EASE, delay: i * 0.05 }}
                className="mono-chip"
              >
                {t.name}
                <span className="text-neutral-400 dark:text-neutral-500">· {t.note}</span>
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
