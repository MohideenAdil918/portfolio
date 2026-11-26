"use client";

import { motion } from "framer-motion";
import { honors, honorsIntro } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  RECOGNITION — borrowed element from the adhivishnu reference:      */
/*  sticky stacking honor cards. Restyled monochrome with the          */
/*  parthh.in accent system (warm gradient for wins, blue for 2nd).    */
/* ------------------------------------------------------------------ */

export function Honors() {
  return (
    <section
      id="honors"
      className="relative bg-neutral-100 dark:bg-[#050505] border-y border-black/5 dark:border-white/5"
    >
      <div className="wrap band">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="t-eyebrow text-neutral-500 dark:text-neutral-400 mb-3"
          >
            {honorsIntro.eyebrow}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
            className="t-heading-lg text-neutral-900 dark:text-white"
          >
            <span className="font-bold">{honorsIntro.headingPlain}</span>{" "}
            <span className="t-serif-accent text-colorfull animate-gradient-x">
              {honorsIntro.headingAccent}
            </span>
          </motion.h2>
        </div>

        <div className="mx-auto max-w-3xl">
          {honors.map((h, i) => (
            <motion.article
              key={`${h.event}-${i}`}
              initial={{ opacity: 0, y: 46 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: EASE }}
              style={{ top: `${84 + i * 16}px`, marginBottom: "18px" }}
              className="sticky rounded-2xl bg-white dark:bg-[#111] ring-1 ring-black/10 dark:ring-white/10 p-6 sm:p-8 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] shadow-black/5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 font-geist-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${
                    h.first
                      ? "text-white"
                      : "text-neutral-900 dark:text-white"
                  }`}
                  style={
                    h.first
                      ? { background: "linear-gradient(120deg, #ff8000, #ff00cc)" }
                      : { background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.4)" }
                  }
                >
                  {h.rank}
                </span>
                <span className="font-geist-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                  {h.date}
                </span>
                <span
                  className="ml-auto rounded-full px-2.5 py-1 font-geist-mono text-[10px] uppercase tracking-[0.14em]"
                  style={
                    h.first
                      ? { color: "#16a34a", background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.35)" }
                      : { color: "#3b82f6", background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.35)" }
                  }
                >
                  {h.stamp}
                </span>
              </div>

              <h3 className="mt-4 text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                {h.event}
              </h3>
              <p className="mt-1 t-sm text-neutral-500 dark:text-neutral-400">{h.venue}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 t-sm">
                <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                  {h.project}
                </span>
                {h.extra && (
                  <span className="text-neutral-500 dark:text-neutral-400">— {h.extra}</span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
