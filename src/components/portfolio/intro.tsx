"use client";

import { motion } from "framer-motion";
import { profile, stats } from "@/lib/data";

const tally = [
  {
    value: stats.projects,
    label: "Projects in the collection",
    ring: "var(--color-grass)",
  },
  {
    value: stats.podiums,
    label: "Competition podiums",
    ring: "var(--color-sky)",
    pad: true,
  },
  {
    value: stats.clients,
    label: "Client builds shipped",
    ring: "var(--color-coral)",
    pad: true,
  },
];

/** Hand-drawn ring that circles each big stat number. */
function Ring({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 220 150"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute -left-[16%] -top-[13%] h-[128%] w-[132%]"
    >
      <path
        d="M 30 96 C 12 62, 44 22, 106 16 C 168 10, 208 40, 206 74 C 204 110, 156 136, 100 134 C 52 132, 22 114, 26 88 C 29 70, 44 58, 62 54"
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Introduction band — the big statement, CTAs, and hand-circled tallies.
 * Sits on cream right after the sticky grass hero.
 */
export function Intro() {
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      aria-label="Introduction"
      className="band relative overflow-hidden bg-cream"
    >
      {/* drift doodles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 hidden h-56 w-56 md:block"
      >
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <path
            fill="var(--color-grass)"
            d="M48 96 C 44 48 92 20 132 36 C 174 53 184 104 160 144 C 135 184 72 184 52 148 C 40 127 50 118 48 96 Z"
          />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 bottom-24 h-20 w-20 md:h-24 md:w-24"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <circle cx="50" cy="50" r="46" fill="var(--color-sky)" />
        </svg>
      </div>

      <div className="wrap">
        <p className="t-micro flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-grass" aria-hidden="true" />
          {profile.role} · {profile.location}
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease }}
          className="t-heading mt-8 max-w-[24ch]"
        >
          I build websites, mobile apps, and practical AI tools. I use AI
          throughout development and understand the code well enough to review,
          debug, and refine it.
        </motion.h2>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#work" className="pill bg-grass text-ink">
            See the work
            <span className="h-2 w-2 rounded-full bg-ink" aria-hidden="true" />
          </a>
          <a href="#method" className="pill pillow rounded-full">
            How I ship
            <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
          </a>
        </div>

        {/* tallies */}
        <div className="mt-20 grid grid-cols-1 gap-y-14 sm:grid-cols-3 sm:gap-x-10">
          {tally.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease }}
            >
              <span className="relative inline-block px-[0.14em]">
                <Ring color={t.ring} />
                <span className="tnum t-display relative block">
                  {String(t.value).padStart(2, "0")}
                </span>
              </span>
              <span className="t-sm mt-4 block max-w-[24ch] text-stone">
                {t.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
