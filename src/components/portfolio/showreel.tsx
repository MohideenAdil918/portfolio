"use client";

import { motion } from "framer-motion";
import { deckCards, stats } from "@/lib/data";
import { EASE, StarGlyph } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  SHOWREEL — borrowed element from the adhivishnu reference: the     */
/*  3D rotating card carousel, restyled to parthh.in's monochrome      */
/*  system (dark cards, gradient glyphs, mono labels). Stats get the   */
/*  hand-drawn ring treatment under the heading.                       */
/* ------------------------------------------------------------------ */

const RING_LEN = 306; // circumference of the r≈48.7 ring

function RingNumber({
  value,
  label,
  delay,
}: {
  value: number;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className="relative flex flex-col items-center"
    >
      <div className="relative h-[124px] w-[124px]">
        <svg viewBox="0 0 110 110" className="absolute inset-0 h-full w-full">
          <motion.circle
            cx="55"
            cy="55"
            r="48.7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="text-neutral-900 dark:text-white"
            transform="rotate(-90 55 55)"
            strokeDasharray={RING_LEN}
            initial={{ pathLength: 0, opacity: 0.2 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.5, ease: EASE, delay: delay + 0.1 }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl font-black tracking-tight text-neutral-900 dark:text-white">
            {value}
          </span>
        </div>
      </div>
      <span className="mt-3 t-micro text-neutral-500 dark:text-neutral-400">{label}</span>
    </motion.div>
  );
}

export function Showreel() {
  const cards = [...deckCards, ...deckCards]; // 20 cards around the ring
  const angle = 360 / cards.length;

  return (
    <section id="showreel" className="relative overflow-hidden bg-neutral-50 dark:bg-black">
      <div className="wrap band">
        {/* heading */}
        <div className="relative flex flex-col items-center text-center pb-14">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 opacity-20 pointer-events-none"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violetglow/30 to-blueglow/30 blur-[60px] animate-pulse" />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative t-eyebrow text-neutral-500 dark:text-neutral-400 mb-3"
          >
            SHOWREEL
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
            className="relative t-heading-lg text-neutral-900 dark:text-white"
          >
            An orbit of{" "}
            <span className="t-serif-accent text-colorfull animate-gradient-x">work.</span>
          </motion.h2>
        </div>

        {/* 3D deck */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: EASE }}
          className="relative"
        >
          <div className="deck" aria-hidden="true">
            <div className="deck-stage">
              <div className="deck-ring">
                {cards.map((c, i) => (
                  <div
                    key={`${c.name}-${i}`}
                    className="deck-card"
                    style={{ "--a": `${i * angle}deg` } as React.CSSProperties}
                  >
                    <div
                      className="h-full w-full rounded-[9px] flex flex-col items-center justify-center gap-2"
                      style={{
                        background: `linear-gradient(150deg, ${c.from}, ${c.to})`,
                      }}
                    >
                      <span className="font-black text-white/95" style={{ fontSize: "clamp(20px,4vw,56px)" }}>
                        {c.glyph}
                      </span>
                      <span className="px-2 rounded-full bg-black/35 text-white font-geist-mono uppercase"
                        style={{ fontSize: "clamp(6px,1vw,11px)", letterSpacing: "0.14em" }}
                      >
                        {c.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="deck-veil" />
          </div>

          {/* floating star accents */}
          <StarGlyph className="absolute left-[8%] top-6 h-5 w-5 text-tangerine motion-safe:animate-pulse" color="#ff8000" />
          <StarGlyph className="absolute right-[10%] bottom-10 h-4 w-4 text-magenta motion-safe:animate-pulse" color="#ff00cc" />
        </motion.div>

        {/* stats with hand-drawn rings */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-14 gap-y-10 sm:gap-x-24">
          <RingNumber value={stats.projects} label="Projects shipped" delay={0} />
          <RingNumber value={stats.podiums} label="Competition podiums" delay={0.12} />
          <RingNumber value={stats.clients} label="Happy clients" delay={0.24} />
        </div>
      </div>
    </section>
  );
}
