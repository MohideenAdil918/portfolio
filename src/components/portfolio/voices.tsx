"use client";

import { motion } from "framer-motion";
import { voices, voicesIntro } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  WHAT OTHERS SAY — parthh.in "The Voices Behind": testimonial       */
/*  cards with serif-italic quotes, initial avatars and mono roles.    */
/* ------------------------------------------------------------------ */

export function Voices() {
  return (
    <section id="voices" className="relative bg-neutral-50 dark:bg-black">
      <div className="wrap band">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="t-eyebrow text-neutral-500 dark:text-neutral-400 mb-3"
          >
            {voicesIntro.eyebrow}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
            className="t-heading-lg text-neutral-900 dark:text-white"
          >
            <span className="font-bold">{voicesIntro.headingPlain}</span>{" "}
            <span className="t-serif-accent text-colorfull animate-gradient-x">
              {voicesIntro.headingAccent}
            </span>
          </motion.h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {voices.map((v, i) => (
            <motion.figure
              key={v.name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 2) * 0.12 }}
              className="relative rounded-2xl bg-white dark:bg-[#111] ring-1 ring-black/10 dark:ring-white/10 p-6 sm:p-8 shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.8)] dark:shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.2)] flex flex-col"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-7 w-7 mb-4 opacity-80"
                style={{ color: v.hue }}
                fill="currentColor"
              >
                <path d="M10 7H6.5C6.5 5.6 7.6 4.5 9 4.5V3C6.8 3 5 4.8 5 7v6h5V7Zm9 0h-3.5c0-1.4 1.1-2.5 2.5-2.5V3c-2.2 0-4 1.8-4 4v6h5V7Z" />
                <path d="M10 13H5v4c0 2.2 1.8 4 4 4h1V13Zm9 0h-5v4c0 2.2 1.8 4 4 4h1V13Z" opacity="0.35" />
              </svg>

              <blockquote className="t-serif-accent text-xl sm:text-2xl leading-snug text-neutral-900 dark:text-white flex-1">
                “{v.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ background: `linear-gradient(135deg, ${v.hue}, ${v.hue}88)` }}
                  aria-hidden="true"
                >
                  {v.name.split(" ").map((w) => w[0]).join("")}
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                    {v.name}
                  </span>
                  <span className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                    {v.role}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
