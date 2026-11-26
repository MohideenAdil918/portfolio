"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { contactIntro, profile, socials } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  CONTACT CTA — big statement + copy-email interaction + social      */
/*  pills, in the parthh.in monochrome system.                         */
/* ------------------------------------------------------------------ */

const socialPaths: Record<string, string> = {
  github:
    "M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.03 10.03 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z",
  linkedin:
    "M6.94 8.5H3.56V21h3.38V8.5ZM5.25 3a2.06 2.06 0 1 0 0 4.12 2.06 2.06 0 0 0 0-4.12ZM21 13.72c0-3.4-1.81-4.98-4.23-4.98-1.95 0-2.82 1.07-3.31 1.83V8.5H10.1c.04.96 0 12.5 0 12.5h3.36v-6.98c0-.37.03-.74.14-1 .24-.62.79-1.26 1.71-1.26 1.21 0 1.69.94 1.69 2.31V21H21v-7.28Z",
  instagram:
    "M12 4.3c2.5 0 2.8 0 3.8.06 2.42.11 3.55 1.26 3.66 3.66.05 1 .06 1.3.06 3.8s-.01 2.8-.06 3.8c-.11 2.4-1.24 3.55-3.66 3.66-1 .05-1.3.06-3.8.06s-2.8-.01-3.8-.06c-2.42-.11-3.55-1.26-3.66-3.66-.05-1-.06-1.3-.06-3.8s.01-2.8.06-3.8C4.65 5.62 5.78 4.47 8.2 4.36c1-.05 1.3-.06 3.8-.06ZM12 2.5c-2.6 0-2.92.01-3.94.06C4.84 2.72 2.97 4.58 2.81 8.06 2.76 9.08 2.75 9.4 2.75 12s.01 2.92.06 3.94c.16 3.48 2.03 5.34 5.51 5.5 1.02.05 1.34.06 3.94.06s2.92-.01 3.94-.06c3.48-.16 5.35-2.02 5.5-5.5.06-1.02.07-1.34.07-3.94s-.01-2.92-.07-3.94c-.15-3.47-2.02-5.34-5.5-5.5C14.92 2.51 14.6 2.5 12 2.5Zm0 4.62a4.88 4.88 0 1 0 0 9.76 4.88 4.88 0 0 0 0-9.76ZM12 15.4a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8Zm5.08-9.03a1.14 1.14 0 1 0 0 2.28 1.14 1.14 0 0 0 0-2.28Z",
  whatsapp:
    "M12 2.04A9.94 9.94 0 0 0 2.06 12c0 1.75.46 3.4 1.28 4.83L2 22l5.3-1.38A9.9 9.9 0 0 0 12 21.96 9.94 9.94 0 0 0 21.94 12 9.94 9.94 0 0 0 12 2.04Zm0 18.16c-1.62 0-3.13-.47-4.4-1.3l-.31-.2-3.14.82.84-3.06-.2-.32A8.13 8.13 0 0 1 3.87 12 8.13 8.13 0 0 1 12 3.85 8.13 8.13 0 0 1 20.13 12 8.13 8.13 0 0 1 12 20.2Zm4.57-6.05c-.25-.13-1.48-.73-1.7-.81-.23-.09-.4-.13-.56.12-.17.25-.65.82-.8.99-.14.16-.29.18-.54.06a6.65 6.65 0 0 1-1.96-1.21 7.35 7.35 0 0 1-1.36-1.7c-.14-.25-.01-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.09-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.47c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.47-.07 1.48-.6 1.69-1.19.21-.58.21-1.08.14-1.19-.06-.11-.22-.17-.47-.29Z",
};

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-neutral-50 dark:bg-black">
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[50vw] h-[50vw] opacity-20 pointer-events-none"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orangey/30 via-magenta/25 to-electric/30 blur-[100px]" />
      </div>

      <div className="wrap band relative text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="t-eyebrow text-neutral-500 dark:text-neutral-400 mb-4"
        >
          {contactIntro.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.08 }}
          className="t-display"
        >
          <span className="text-neutral-900 dark:text-white">{contactIntro.headingPlain}</span>{" "}
          <span className="t-serif-accent normal-case tracking-normal text-colorfull animate-gradient-x">
            {contactIntro.headingAccent}
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
          className="mt-5 t-micro text-neutral-500 dark:text-neutral-400"
        >
          {contactIntro.note}
        </motion.p>

        {/* email row */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.28 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={`mailto:${profile.email}`}
            className="x-pill group"
          >
            <span aria-hidden="true" className="x-pill-spin absolute inset-[-200%]" />
            <span aria-hidden="true" className="absolute inset-px rounded-full bg-white dark:bg-neutral-950" />
            <span className="relative z-10 inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-semibold text-neutral-900 dark:text-white">
              <Mail className="h-4 w-4" />
              {profile.email}
            </span>
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-live="polite"
            className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium ring-1 ring-black/10 dark:ring-white/15 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
            <span className="font-geist-mono text-[11px] uppercase tracking-[0.14em]">
              {copied ? "Copied" : "Copy"}
            </span>
          </button>
        </motion.div>

        {/* socials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.36 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="group flex h-11 w-11 items-center justify-center rounded-full bg-white dark:bg-[#111] ring-1 ring-black/10 dark:ring-white/10 shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.8)] dark:shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.2)] transition-transform duration-300 hover:scale-110 hover:ring-black/25 dark:hover:ring-white/30"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px] fill-neutral-700 dark:fill-neutral-300 transition-colors group-hover:fill-neutral-900 dark:group-hover:fill-white"
                aria-hidden="true"
              >
                <path d={socialPaths[s.icon]} />
              </svg>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER — parthh.in style: quiet strip with brand, quick links and  */
/*  a built-with line.                                                 */
/* ------------------------------------------------------------------ */

export function Footer() {
  return (
    <footer className="w-full bg-neutral-100 dark:bg-black pt-12 md:pt-16 pb-8 px-4 md:px-10 border-t border-black/5 dark:border-neutral-900 transition-colors duration-500">
      <div className="wrap">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          <div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold tracking-widest">
              {profile.firstName.slice(0, 2).toUpperCase()}
            </span>
            <p className="mt-4 max-w-xs t-sm text-neutral-500 dark:text-neutral-400">
              {profile.bio}
            </p>
          </div>

          <nav aria-label="Footer" className="flex gap-14">
            <div>
              <p className="t-micro text-neutral-400 dark:text-neutral-500 mb-3">Pages</p>
              <ul className="space-y-2">
                {["#top", "#work", "#skills", "#contact"].map((h, i) => (
                  <li key={h}>
                    <a
                      href={h}
                      className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                    >
                      {["Home", "Work", "Skills", "Contact"][i]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="t-micro text-neutral-400 dark:text-neutral-500 mb-3">Socials</p>
              <ul className="space-y-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-black/5 dark:border-neutral-900 pt-6">
          <p className="font-geist-mono text-[11px] text-neutral-500 dark:text-neutral-500">
            © {new Date().getFullYear()} {profile.name} — All rights reserved.
          </p>
          <p className="font-geist-mono text-[11px] text-neutral-500 dark:text-neutral-500">
            Built with Next.js, Tailwind & Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
