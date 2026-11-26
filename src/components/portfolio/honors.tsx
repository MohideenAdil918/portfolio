"use client";

import { motion } from "framer-motion";
import { honors, honorsIntro } from "@/lib/data";

/**
 * Recognition — grass band with award cards that stack like pillows on scroll.
 * First-place cards get the hand-drawn star doodle from the original.
 */
export function Honors() {
  return (
    <section
      id="honors"
      aria-label="Recognition"
      className="relative scroll-mt-16 bg-grass"
    >
      <div className="wrap flex flex-col justify-center py-[clamp(88px,11vh,136px)]">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="t-micro flex items-center gap-2.5"
        >
          <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
          {honorsIntro.eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="t-heading-lg mt-4 max-w-[16ch]"
        >
          {honorsIntro.heading}
        </motion.h2>

        <div className="mx-auto mt-[clamp(24px,4vh,48px)] w-full max-w-[600px]">
          {honors.map((h, i) => (
            <div
              key={h.event}
              className="sticky pb-6"
              style={{ top: `${84 + i * 16}px` }}
            >
              <motion.article
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="pillow flex min-h-[310px] flex-col justify-between gap-8 p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="relative inline-block">
                    <span
                      className={`tnum t-heading-lg leading-none ${
                        h.first ? "" : "text-stone"
                      }`}
                    >
                      {h.rank}
                    </span>
                    {h.first && (
                      <svg
                        viewBox="0 0 60 60"
                        aria-hidden="true"
                        className="absolute -right-9 -top-3 h-9 w-9 rotate-[10deg]"
                      >
                        <path
                          d="M30 5 L38 23 L57 25 L42 36 L48 55 L30 43 L12 54 L18 35 L3 24 L22 23 Z"
                          fill="none"
                          stroke="var(--color-coral)"
                          strokeWidth="4"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="t-micro tnum rounded-full bg-sandstone px-3 py-1.5">
                    {h.date}
                  </span>
                </div>
                <div>
                  <h3 className="t-heading-sm">{h.event}</h3>
                  <p className="t-sm mt-1 text-stone">{h.venue}</p>
                  <p className="t-micro mt-3 text-ink/70">Project: {h.project}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span
                      className={`t-micro rounded-full border-2 px-3 py-1.5 ${
                        h.first
                          ? "border-coral text-coral"
                          : "border-sky text-sky"
                      }`}
                    >
                      {h.stamp}
                    </span>
                    {h.extra && (
                      <span className="t-micro rounded-full bg-sandstone px-3 py-1.5">
                        {h.extra}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
