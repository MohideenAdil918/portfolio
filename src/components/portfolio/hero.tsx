"use client";

import { motion } from "framer-motion";
import { profile, projects, stats } from "@/lib/data";

/** CSS-mock "screenshot" used on deck cards and work cards (swap for real images). */
export function MockShot({
  from,
  to,
  glyph,
  className = "",
}: {
  from: string;
  to: string;
  glyph: string;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center ${className}`}
      style={{ background: `linear-gradient(160deg, ${from}, ${to})` }}
    >
      {/* tiny fake browser chrome */}
      <div className="flex h-full w-full flex-col overflow-hidden rounded-[9px] bg-white/25 backdrop-blur-[1px]">
        <div className="flex items-center gap-1 px-2 pt-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <span
            className="select-none font-medium leading-none text-white"
            style={{ fontSize: "clamp(20px, 4vw, 56px)", textShadow: "0 2px 12px rgba(30,32,27,.18)" }}
            aria-hidden="true"
          >
            {glyph}
          </span>
        </div>
      </div>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  const deck = [...projects, ...projects].slice(0, 24); // 24 cards around the ring
  const angle = 360 / deck.length;

  return (
    <section
      id="top"
      aria-label="Intro"
      className="sticky top-0 z-0 flex min-h-[100lvh] flex-col overflow-hidden bg-grass"
    >
      <div className="flex w-full grow flex-col">
        <div className="wrap flex grow flex-col items-center justify-center pb-4 pt-24 text-center">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.05}
            className="pill mb-6 border-2 border-ink/15 bg-white/60 text-[13px] text-ink"
          >
            <span className="relative inline-flex h-2 w-2">
              <span className="live-ring absolute inset-0 rounded-full border border-grass-deep" />
              <span className="h-2 w-2 rounded-full bg-grass-deep" aria-hidden="true" />
            </span>
            {profile.availability}
          </motion.p>

          <h1 className="overflow-hidden px-2">
            <motion.span
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.15}
              className="block whitespace-nowrap text-[clamp(2.6rem,11.5vw,8.75rem)] font-medium leading-[0.95] tracking-[-0.06em]"
            >
              {profile.name.toUpperCase()}
            </motion.span>
          </h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.3}
            className="t-sub mt-5 text-ink/75"
          >
            {profile.role}
          </motion.p>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.42}
            className="t-micro mt-3 hidden text-ink/60 sm:block"
          >
            {profile.tagline}
          </motion.p>
          {/* parthh.in-style impact line */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.5}
            className="t-sm mt-6 max-w-[46ch] text-ink/70 md:hidden"
          >
            {profile.impactLine}
          </motion.p>
        </div>

        {/* rotating deck */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.6}
          className="shrink-0"
          aria-hidden="true"
        >
          <div className="deck">
            <div className="deck-stage">
              <div className="deck-ring">
                {deck.map((p, i) => (
                  <figure
                    key={`${p.name}-${i}`}
                    className="deck-card"
                    style={{ "--a": `${i * angle}deg` } as React.CSSProperties}
                  >
                    <MockShot from={p.thumb[0]} to={p.thumb[1]} glyph={p.glyph} />
                  </figure>
                ))}
              </div>
            </div>
            <div className="deck-veil" />
          </div>
        </motion.div>

        {/* stat chips */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.75}
          className="wrap flex shrink-0 flex-wrap items-center justify-center gap-2.5 pb-8"
        >
          <span className="pill bg-ink text-cream">{stats.projects} projects</span>
          <span className="pill bg-white/70 text-ink">{stats.podiums} podiums</span>
          <span className="pill bg-white/70 text-ink">{stats.clients} client builds</span>
        </motion.div>
      </div>
    </section>
  );
}
