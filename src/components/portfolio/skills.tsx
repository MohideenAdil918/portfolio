"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { marqueeSkills, skillCategories, skillsIntro } from "@/lib/data";

/**
 * The stack — dual-direction skill marquees up top, then a filterable field
 * of skill chips (pick a discipline to filter, like the original).
 */
export function Skills() {
  const [active, setActive] = useState<string | null>(null);
  const visible = active
    ? skillCategories.filter((c) => c.id === active)
    : skillCategories;

  const chipCounts = marqueeSkills.length;

  return (
    <section id="skills" aria-label="Skills" className="band relative overflow-hidden bg-cream">
      {/* doodles */}
      <svg
        viewBox="0 0 100 84"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-[5%] top-14 hidden w-24 md:block"
      >
        <path
          d="M52 12 C 84 14 92 54 62 62 C 38 68 24 46 44 36 C 57 30 66 42 55 48"
          stroke="var(--color-sky)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 bottom-40 hidden w-20 md:block"
      >
        <path d="M50 8 V28" stroke="var(--color-grass)" strokeWidth="6" strokeLinecap="round" />
        <path d="M50 72 V92" stroke="var(--color-grass)" strokeWidth="6" strokeLinecap="round" />
        <path d="M12 50 H32" stroke="var(--color-grass)" strokeWidth="6" strokeLinecap="round" />
        <path d="M68 50 H88" stroke="var(--color-grass)" strokeWidth="6" strokeLinecap="round" />
        <path d="M24 24 L38 38" stroke="var(--color-grass)" strokeWidth="6" strokeLinecap="round" />
        <path d="M62 62 L76 76" stroke="var(--color-grass)" strokeWidth="6" strokeLinecap="round" />
        <path d="M76 24 L62 38" stroke="var(--color-grass)" strokeWidth="6" strokeLinecap="round" />
        <path d="M38 62 L24 76" stroke="var(--color-grass)" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <svg
        viewBox="0 0 120 70"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-[7%] hidden w-28 -rotate-6 md:block"
      >
        <path
          d="M8 52 C 26 12 56 10 56 36 C 56 60 28 62 32 42 C 36 22 66 18 112 32"
          stroke="var(--color-coral)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* skill marquees — two rows, opposite directions */}
      <div className="overflow-hidden" aria-hidden="true">
        <div className="flex w-max items-center gap-3 py-1 marquee-track" style={{ "--marquee-dur": "46s" } as React.CSSProperties}>
          {[0, 1].map((half) => (
            <div key={half} className="flex w-max items-center gap-3">
              {marqueeSkills.slice(0, chipCounts / 2).map((s) => (
                <span
                  key={`${half}-${s}`}
                  className="flex h-12 shrink-0 items-center justify-center rounded-full bg-white px-5 text-ink t-label"
                >
                  {s}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-3 flex w-max items-center gap-3 py-1 marquee-track reverse" style={{ "--marquee-dur": "52s" } as React.CSSProperties}>
          {[0, 1].map((half) => (
            <div key={half} className="flex w-max items-center gap-3">
              {marqueeSkills.slice(chipCounts / 2).map((s) => (
                <span
                  key={`${half}-${s}`}
                  className="flex h-12 shrink-0 items-center justify-center rounded-full bg-white px-5 text-ink t-label"
                >
                  {s}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="wrap mt-16 w-full">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-x-16">
          <div>
            <p className="t-micro flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-sky" aria-hidden="true" />
              {skillsIntro.eyebrow}
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="t-heading-lg mt-5"
            >
              {skillsIntro.heading}
            </motion.h2>
            <p className="t-sm mt-4 max-w-[56ch] text-stone">{skillsIntro.body}</p>
          </div>

          {/* category filters */}
          <div className="flex flex-wrap gap-2 lg:justify-end" role="group" aria-label="Filter skills by discipline">
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-pressed={active === null}
              className={`pill border-2 transition-colors ${
                active === null
                  ? "border-ink bg-ink text-cream"
                  : "border-ink/15 bg-white text-ink hover:border-ink/40"
              }`}
            >
              All
            </button>
            {skillCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(active === c.id ? null : c.id)}
                aria-pressed={active === c.id}
                className={`pill border-2 transition-colors ${
                  active === c.id
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/15 bg-white text-ink hover:border-ink/40"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* skill field */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((cat) => (
              <motion.article
                layout
                key={cat.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="pillow p-7"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="t-heading-sm">{cat.label}</h3>
                  <span className="t-micro text-stone">{cat.note}</span>
                </div>
                <ul role="list" className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <li
                      key={s}
                      className="t-micro rounded-full bg-sandstone px-3 py-1.5 text-ink"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
