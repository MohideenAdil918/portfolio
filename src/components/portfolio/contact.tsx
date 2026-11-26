"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail, ArrowUpRight } from "lucide-react";
import { contactIntro, footerColumns, profile, socials } from "@/lib/data";
import { EASE } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  CONTACT CTA — big statement + copy-email interaction + socials.    */
/*  FOOTER — giant Clash Display headline with inline avatar bubbles,  */
/*  a white rounded link-card with columns, and a copyright bar with   */
/*  brand-colored social hover states.                                 */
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
          <a href={`mailto:${profile.email}`} className="x-pill group">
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
              className="group flex h-11 w-11 items-center justify-center rounded-full bg-white dark:bg-[#111113] ring-1 ring-black/10 dark:ring-white/10 shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.8)] dark:shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.2)] transition-transform duration-300 hover:scale-110 hover:ring-black/25 dark:hover:ring-white/30"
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
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */

function AvatarBubble({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative rounded-full overflow-hidden bg-gradient-to-br from-tangerine via-magenta to-electric shrink-0 ${className}`}
    >
      <span className="absolute inset-0 flex items-center justify-center text-white font-black">
        {profile.firstName.slice(0, 2).toUpperCase()}
      </span>
    </span>
  );
}

function FooterLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group flex items-center gap-2 w-fit"
    >
      <span className="relative inline-block text-sm md:text-base text-neutral-600 dark:text-white tracking-wide font-fjalla">
        {label}
        <span
          aria-hidden="true"
          className="absolute left-0 bottom-0 w-full h-[1px] bg-black dark:bg-white origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        />
      </span>
      <ArrowUpRight className="w-3 h-3 text-neutral-900 dark:text-white opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
    </a>
  );
}

export function Footer() {
  const initials = profile.firstName.slice(0, 2).toUpperCase();
  return (
    <footer className="w-full bg-neutral-100 dark:bg-black pt-10 md:pt-20 pb-6 md:pb-10 px-4 md:px-10 border-t border-black/5 dark:border-neutral-900 transition-colors duration-500">
      <div className="mx-auto max-w-[1400px]">
        {/* giant headline row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2 md:gap-10 mb-12 md:mb-32">
          <div className="flex flex-col gap-4 md:gap-8 flex-1">
            <div className="flex items-center gap-4 -ml-1 w-fit">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold tracking-widest">
                {initials}
              </span>
              <span className="text-sm font-fjalla tracking-wide text-neutral-500 uppercase">
                {profile.name}
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium text-neutral-900 dark:text-white tracking-tight leading-[0.9] font-clash">
              Let&apos;s build{" "}
              <AvatarBubble className="inline-block align-baseline w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 border-2 border-white dark:border-transparent shadow-lg dark:shadow-none -mb-1 md:-mb-2" />{" "}
              <span className="font-nyght italic font-medium text-colorfull animate-gradient-x">
                {contactIntro.headingAccent}
              </span>
            </h2>
          </div>
          <div className="flex-shrink-0 hidden md:flex justify-end pb-2">
            <AvatarBubble className="w-[200px] h-[200px]" />
          </div>
        </div>

        {/* white link card */}
        <div className="bg-white dark:bg-[#0A0A0A] rounded-3xl py-6 px-4 md:py-10 md:px-10 mb-10 md:mb-20 shadow-sm dark:shadow-none transition-colors duration-500">
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16">
            <div className="flex flex-col gap-6 max-w-lg">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-[10px] font-bold tracking-widest">
                  {initials}
                </span>
                <span className="text-base font-outfit font-semibold text-neutral-900 dark:text-white">
                  {profile.name}
                </span>
              </div>
              <p className="text-neutral-500 dark:text-neutral-400 text-sm md:text-base leading-relaxed font-fjalla max-w-md">
                {profile.bio}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-3 lg:gap-x-12 w-full lg:w-auto">
              {footerColumns.map((col) => (
                <div key={col.title} className="flex flex-col gap-4">
                  <p className="text-neutral-400 dark:text-neutral-500 font-medium mb-2 font-outfit text-sm">
                    {col.title}
                  </p>
                  <div className="flex flex-col gap-3">
                    {col.links.map((l) => (
                      <FooterLink key={l.label} label={l.label} href={l.href} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <p className="text-[10px] text-neutral-400 dark:text-neutral-500 leading-relaxed font-outfit">
              This portfolio is a personal demo — the sample projects, honors and testimonials
              show the structure. Swap in your own story from{" "}
              <span className="font-geist-mono">src/lib/data.ts</span>.
            </p>
          </div>
        </div>

        {/* bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-black/5 dark:border-neutral-900 transition-colors duration-500">
          <p className="text-neutral-500 text-sm font-fjalla tracking-wide uppercase">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className={`text-neutral-500 transition-colors duration-300 ${s.hover}`}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d={socialPaths[s.icon]} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
