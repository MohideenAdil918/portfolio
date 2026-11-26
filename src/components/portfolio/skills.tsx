"use client";

import { motion } from "framer-motion";
import { skillsIntro, skillset } from "@/lib/data";
import { EASE } from "./motion-primitives";
import { TechGlyph } from "./tech-icons";

/* ------------------------------------------------------------------ */
/*  MY SKILLSET — "The Magic Behind": an overlapping rounded card      */
/*  pulled up over the showcase, a slowly rotating metallic flower     */
/*  behind the heading, and mono chips with real brand glyphs.         */
/* ------------------------------------------------------------------ */

/** Original metallic flower artwork (petal rings, dark chrome feel). */
function SteelFlower({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 10 }, (_, i) => i * 36);
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="petal-g" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#3f3f46" />
          <stop offset="45%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </radialGradient>
        <linearGradient id="petal-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#71717a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#27272a" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {petals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 100 100)`}>
          <path
            d="M100 100 C 82 74, 86 42, 100 22 C 114 42, 118 74, 100 100 Z"
            fill="url(#petal-g)"
            stroke="url(#petal-edge)"
            strokeWidth="1.1"
          />
        </g>
      ))}
      <circle cx="100" cy="100" r="14" fill="#0a0a0a" stroke="#52525b" strokeWidth="1.4" />
      <circle cx="100" cy="100" r="5" fill="#3f3f46" />
    </svg>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative mx-auto -mt-[50px] md:-mt-[150px] lg:-mt-[200px] z-30 flex h-full flex-col rounded-3xl py-0 px-4 md:px-10 max-w-[1400px] bg-neutral-50 dark:bg-black"
    >
      <div className="relative w-full">
        {/* rotating flower behind the heading */}
        <div className="flower-container absolute left-1/2 -translate-x-1/2 top-0 z-0 pointer-events-none">
          <div className="w-[250px] h-[250px] md:w-[320px] md:h-[320px] lg:w-[420px] lg:h-[420px]">
            <SteelFlower className="flower-spin w-full h-full opacity-65 select-none object-contain invert dark:invert-0 transition-[filter] duration-500" />
          </div>
        </div>

        <div className="relative z-10 pt-[150px] md:pt-[210px] lg:pt-[280px]">
          <div className="text-center mb-12 md:mb-16 px-0">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
              className="mb-2 md:mb-3 text-[10px] md:text-sm font-normal tracking-widest text-neutral-500 dark:text-white/70 uppercase font-outfit"
            >
              {skillsIntro.eyebrow}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
              className="relative z-10 text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-balance"
            >
              <span className="font-outfit font-semibold text-neutral-900 dark:text-white">
                {skillsIntro.headingPlain}{" "}
              </span>
              <span className="text-colorfull animate-gradient-x font-nyght tracking-wide">
                {skillsIntro.headingAccent}
              </span>
            </motion.h2>
          </div>

          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.02 } },
            }}
            className="relative z-10 mx-auto flex max-w-[400px] sm:max-w-[480px] md:max-w-2xl lg:max-w-4xl flex-wrap justify-center gap-2 sm:gap-2 lg:gap-4 pb-16 md:pb-24"
          >
            {skillset.map((s) => (
              <motion.li
                key={s.name}
                variants={{
                  hidden: { opacity: 0, scale: 0.85, y: 10 },
                  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
                }}
              >
                <span className="mono-chip cursor-default px-2 py-1 text-sm">
                  <TechGlyph
                    icon={s.icon}
                    className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 object-contain shrink-0"
                  />
                  {!s.icon && (
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ background: s.hue, boxShadow: `0 0 8px ${s.hue}66` }}
                    />
                  )}
                  {s.name}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
