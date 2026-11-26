"use client";

import { motion } from "framer-motion";
import { ledger, offer, profile } from "@/lib/data";

/**
 * About — bio heading with the coral squiggle, a bordered ledger of
 * experience rows, and the big white "what I take on" offer card.
 * Ends with the night wave that hands off to the contact band.
 */
export function About() {
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <>
      <section id="about" aria-label="About" className="band scroll-mt-16 bg-cream">
        <div className="wrap grid grid-cols-1 gap-y-14 lg:grid-cols-[1.4fr_1fr] lg:gap-x-20">
          <div>
            <p className="t-micro flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-grass" aria-hidden="true" />
              About
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease }}
              className="t-heading mt-6 max-w-[24ch]"
            >
              {profile.bio}
            </motion.h2>
            <svg
              viewBox="0 0 240 26"
              fill="none"
              aria-hidden="true"
              preserveAspectRatio="none"
              className="mt-4 h-[14px] w-[clamp(200px,40vw,320px)]"
            >
              <path
                d="M6 16 C 26 4, 44 22, 64 13 C 84 4, 100 22, 120 13 C 140 4, 156 22, 176 13 C 196 4, 214 20, 234 11"
                stroke="var(--color-coral)"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
            <p className="t-sm mt-6 max-w-[44ch] text-stone">{profile.impactLine}</p>
          </div>

          <ul role="list" className="flex flex-col lg:pt-14">
            {ledger.map((row, i) => (
              <motion.li
                key={row.role}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}
                className="overflow-hidden border-t border-ink/15 last:border-b"
              >
                <div className="flex items-baseline gap-x-6 py-5">
                  <div className="min-w-0">
                    <p className="t-label">{row.role}</p>
                    <p className="t-sm mt-0.5 text-stone">{row.org}</p>
                  </div>
                  <span className="t-micro tnum ml-auto shrink-0 whitespace-nowrap text-stone">
                    {row.period}
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="wrap mt-16">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease }}
            className="pillow-lg grid gap-y-10 p-[clamp(28px,4.5vw,56px)] lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-x-16"
          >
            <div>
              <p className="t-micro text-stone">{offer.eyebrow}</p>
              <p className="t-heading-sm mt-4 max-w-[26ch] font-medium">{offer.heading}</p>
            </div>
            <div className="space-y-5 lg:justify-self-end lg:text-right">
              <ul className="flex flex-wrap gap-2 lg:justify-end" role="list">
                {offer.chips.map((chip) => (
                  <li key={chip} className="t-micro rounded-full bg-sandstone px-3 py-1.5">
                    {chip}
                  </li>
                ))}
              </ul>
              <a href={`mailto:${profile.email}`} className="pill bg-grass text-ink">
                {offer.cta}
                <span className="h-2 w-2 rounded-full bg-ink" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* hand-off wave into the night contact band */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="-mb-px block h-[clamp(40px,6vw,90px)] w-full bg-cream"
      >
        <path
          d="M0 90 L0 52 C 120 12 240 12 360 44 C 480 76 600 76 720 44 C 840 12 960 12 1080 44 C 1200 76 1320 76 1440 48 L1440 90 Z"
          fill="var(--color-night)"
        />
      </svg>
    </>
  );
}
