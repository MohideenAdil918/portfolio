"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Instagram } from "lucide-react";
import { footerColumns, footerIntro, profile, socials } from "@/lib/data";
import { GooeyBlob } from "./gooey-blob";

/* ------------------------------------------------------------------ */
/*  Footer — giant "Let's create / something real." with hoverable     */
/*  avatar, WebGL gooey blob circle, white card with SVG signature     */
/*  that draws itself (strokeDashoffset 920 → 0 over 5.2s) plus the    */
/*  five link columns and social row.                                  */
/* ------------------------------------------------------------------ */

function Signature() {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div className="relative -ml-2 w-fit" aria-label={`${profile.name} signature`}>
      <motion.svg
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 620 165"
        className="h-20 w-[290px] text-neutral-900 dark:text-white sm:h-24 sm:w-[350px]"
        role="img"
      >
        <title>{profile.name}</title>
        <motion.text
          x="12"
          y="104"
          initial={{ strokeDashoffset: reduced ? 0 : 920, fillOpacity: reduced ? 1 : 0 }}
          whileInView={{ strokeDashoffset: 0, fillOpacity: 1 }}
          viewport={{ once: true, amount: 0.65 }}
          transition={{
            strokeDashoffset: reduced ? { duration: 0 } : { duration: 5.2, ease: "easeInOut" },
            fillOpacity: reduced ? { duration: 0 } : { duration: 1.2, delay: 4.2, ease: "easeOut" },
          }}
          style={{
            fontFamily: "var(--font-autography), cursive",
            fontSize: 112,
            strokeDasharray: 920,
          }}
          stroke="currentColor"
          strokeWidth="1.45"
          fill="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {footerIntro.signature}
        </motion.text>
      </motion.svg>
    </div>
  );
}

function XIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setMounted(true);
      setIsDark(document.documentElement.classList.contains("dark"));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <footer
      className="w-full bg-neutral-100 dark:bg-black pt-10 md:pt-20 pb-6 md:pb-10 px-4 md:px-10 border-t border-black/5 dark:border-neutral-900 transition-colors duration-500"
      id="guestbook"
    >
      {/* headline + blob */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2 md:gap-10 mb-12 md:mb-32">
        <div className="flex flex-row items-end justify-between w-full md:w-2/3 gap-2">
          <div className="flex flex-col gap-4 md:gap-8 flex-1">
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium text-neutral-900 dark:text-white tracking-tight leading-[0.9] font-clash">
              <span className="inline-flex items-center gap-2 md:gap-4">
                <motion.span
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="inline-flex"
                >
                  <span className="rounded-full cursor-pointer w-12 h-12 md:w-20 md:h-20 border-2 border-white dark:border-transparent shadow-lg dark:shadow-none bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white font-clash font-bold flex items-center justify-center text-sm md:text-xl">
                    AM
                  </span>
                </motion.span>
                {footerIntro.headingTop}
              </span>
              <br />
              <span className="text-neutral-500">{footerIntro.headingBottom}</span>
            </h2>
          </div>
          <div className="flex-shrink-0 md:hidden -mb-2">
            <div className="relative w-[70px] h-[70px] rounded-full overflow-hidden">
              {mounted && <GooeyBlob backgroundColor={isDark ? "#000000" : "#f5f5f5"} />}
            </div>
          </div>
        </div>
        <div className="hidden md:flex w-auto justify-end pb-2">
          <div className="relative w-[200px] h-[200px] rounded-full overflow-hidden">
            {mounted && <GooeyBlob backgroundColor={isDark ? "#000000" : "#f5f5f5"} />}
          </div>
        </div>
      </div>

      {/* white card: signature + columns */}
      <div className="bg-white dark:bg-[#0A0A0A] rounded-3xl py-6 px-4 md:py-10 md:px-10 mb-10 md:mb-20 shadow-sm dark:shadow-none transition-colors duration-500">
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16">
          <div className="flex flex-col gap-6 max-w-lg">
            <Signature />
            <p className="text-neutral-500 dark:text-neutral-400 text-sm md:text-base leading-relaxed font-fjalla max-w-md">
              {footerIntro.blurb}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-12 w-full lg:w-auto">
            {footerColumns.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h4 className="text-neutral-400 font-medium mb-2 font-outfit">{col.title}</h4>
                <div className="flex flex-col gap-3">
                  {col.links.map((l) => (
                    <a key={l.name} href={l.href} className="group flex items-center gap-2 w-fit">
                      <span className="relative inline-block text-sm md:text-base text-neutral-600 dark:text-white tracking-wide font-fjalla">
                        {l.name}
                        <span className="absolute left-0 bottom-0 w-full h-[1px] bg-black dark:bg-white origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                      </span>
                      <svg
                        className="w-3 h-3 text-neutral-900 dark:text-white opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* socials — same bottom row as the copyright, right-aligned like the original */}
      <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-neutral-400">
        <span className="uppercase tracking-wide">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </span>
        <div className="flex items-center gap-5">
          <motion.a
            href={socials.find((s) => s.label === "LinkedIn")?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-[#0A66C2] transition-colors duration-300"
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" fill="currentColor" strokeWidth={0} />
          </motion.a>
          <motion.a
            href={socials.find((s) => s.label === "GitHub")?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-black dark:hover:text-white transition-colors duration-300"
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" fill="currentColor" strokeWidth={0} />
          </motion.a>
          <motion.a
            href={socials.find((s) => s.label === "X")?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-black dark:hover:text-white transition-colors duration-300"
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="X"
          >
            <XIcon />
          </motion.a>
          <motion.a
            href={socials.find((s) => s.label === "Instagram")?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-[#E4405F] transition-colors duration-300"
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" fill="currentColor" strokeWidth={0} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
