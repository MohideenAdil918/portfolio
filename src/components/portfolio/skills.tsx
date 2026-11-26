"use client";

import { motion } from "framer-motion";
import { skillsIntro, skillset } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  MY SKILLSET — parthh.in "The Magic Behind": eyebrow + heading      */
/*  with a colorful gradient serif accent, then a centered wrap of     */
/*  mono chips (inset-highlight cards) with colored tech dots.         */
/* ------------------------------------------------------------------ */

export function Skills() {
  return (
    <section
      id="skills"
      className="relative bg-neutral-100 dark:bg-[#050505] border-y border-black/5 dark:border-white/5"
    >
      <div className="wrap band text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="t-eyebrow text-neutral-500 dark:text-neutral-400 mb-3"
        >
          {skillsIntro.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
          className="t-heading-lg text-neutral-900 dark:text-white"
        >
          <span className="font-bold">{skillsIntro.headingPlain}</span>{" "}
          <span className="t-serif-accent text-colorfull animate-gradient-x tracking-wide">
            {skillsIntro.headingAccent}
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
          className="mx-auto mt-5 max-w-xl t-sm text-neutral-600 dark:text-neutral-400"
        >
          {skillsIntro.body}
        </motion.p>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.018 } },
          }}
          className="relative z-10 mx-auto mt-10 flex max-w-[400px] sm:max-w-[480px] md:max-w-2xl lg:max-w-4xl flex-wrap justify-center gap-2 md:gap-2.5"
        >
          {skillset.map((s) => (
            <motion.li
              key={s.name}
              variants={{
                hidden: { opacity: 0, scale: 0.85, y: 10 },
                show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
              }}
            >
              <span className="mono-chip cursor-default">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{
                    background: s.hue,
                    boxShadow: `0 0 8px ${s.hue}66`,
                  }}
                />
                {s.name}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
