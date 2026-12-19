"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { footerColumns, footerIntro, profile, socials } from "@/lib/data";
import { asset } from "@/lib/asset";

const GooeyBlob = dynamic(
  () => import("./gooey-blob").then((m) => m.GooeyBlob),
  { ssr: false },
);

/* ------------------------------------------------------------------ */
/*  Footer — giant "Let's create / something real." with hoverable     */
/*  avatar, WebGL gooey blob circle, white card with SVG signature     */
/*  that draws itself (strokeDashoffset 920 → 0 over 1.8s) plus the    */
/*  five link columns and social row.                                  */
/* ------------------------------------------------------------------ */

function Signature() {
  const reduced = useReducedMotion() ?? false;

  return (
    <div className="relative -ml-2 w-fit max-w-full" aria-label={`${profile.name} signature`}>
      <motion.svg
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 700 185"
        className="h-20 w-[310px] max-w-full text-neutral-900 dark:text-white sm:h-24 sm:w-[375px]"
        role="img"
      >
        <title>{profile.name}</title>
        <motion.text
          x="44"
          y="104"
          initial={{ strokeDashoffset: reduced ? 0 : 920, fillOpacity: reduced ? 1 : 0 }}
          whileInView={{ strokeDashoffset: 0, fillOpacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            strokeDashoffset: reduced ? { duration: 0 } : { duration: 1.8, ease: "easeInOut" },
            fillOpacity: reduced ? { duration: 0 } : { duration: 0.45, delay: 1.0, ease: "easeOut" },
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
  const footerRef = useRef<HTMLElement>(null);
  const [showBlob, setShowBlob] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const syncTheme = () => setIsDark(document.documentElement.classList.contains("dark"));
    const syncSize = () => setIsDesktop(window.matchMedia("(min-width: 768px)").matches);
    syncTheme();
    syncSize();
    const mo = new MutationObserver(syncTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const mq = window.matchMedia("(min-width: 768px)");
    mq.addEventListener("change", syncSize);
    const el = footerRef.current;
    let io: IntersectionObserver | undefined;
    if (el) {
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            setShowBlob(true);
            io?.disconnect();
          }
        },
        { rootMargin: "350px" },
      );
      io.observe(el);
    }
    return () => {
      mo.disconnect();
      mq.removeEventListener("change", syncSize);
      io?.disconnect();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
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
                  <img
                    src={asset("/images/my-image/Main-Avatar.webp")}
                    alt="Avatar"
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="rounded-full cursor-pointer w-12 h-12 md:w-20 md:h-20 border-2 border-white dark:border-transparent shadow-lg dark:shadow-none object-cover"
                  />
                </motion.span>
                {footerIntro.headingTop}
              </span>
              <br />
              <span className="text-neutral-500">{footerIntro.headingBottom}</span>
            </h2>
          </div>
          <div className="flex-shrink-0 md:hidden -mb-2">
            <div className="relative w-[70px] h-[70px] rounded-full overflow-hidden">
              {showBlob && !isDesktop && <GooeyBlob backgroundColor={isDark ? "#000000" : "#f5f5f5"} />}
            </div>
          </div>
        </div>
        <div className="hidden md:flex w-auto justify-end pb-2">
          <div className="relative w-[200px] h-[200px] rounded-full overflow-hidden">
            {showBlob && isDesktop && <GooeyBlob backgroundColor={isDark ? "#000000" : "#f5f5f5"} />}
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
                    <a
                      key={l.name}
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-2 w-fit"
                    >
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
        <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
          <a
            href="https://www.dmca.com/Protection/Status.aspx?ID=76ded1bc-fdea-4259-ac3d-31817178320f&refurl=https://parthh.in/"
            title="DMCA.com Protection Status"
            className="dmca-badge inline-block opacity-70 hover:opacity-100 transition-opacity duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://images.dmca.com/Badges/dmca_protected_sml_120m.png?ID=76ded1bc-fdea-4259-ac3d-31817178320f"
              alt="DMCA.com Protection Status"
              width={120}
              height={20}
              loading="lazy"
              decoding="async"
              className="h-5 w-auto"
            />
          </a>
          <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-2 leading-relaxed font-outfit">
            This site is protected. Read our{" "}
            <a href="#guestbook" className="underline hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors">
              Privacy Policy
            </a>{" "}
            &amp;{" "}
            <a href="#guestbook" className="underline hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors">
              Terms
            </a>
            .
          </p>
        </div>
      </div>

      {/* socials — same bottom row as the copyright, right-aligned like the original */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-black/5 dark:border-neutral-900 transition-colors duration-500">
        <p className="text-neutral-500 text-sm font-fjalla">
          © 2026 {profile.name.toUpperCase()}. ALL RIGHTS RESERVED.
        </p>
        <div className="flex items-center gap-4">
          <motion.a
            href={socials.find((s) => s.label === "GitHub")?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-green-600 dark:hover:text-green-500 transition-colors duration-300"
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" fill="currentColor" strokeWidth={0} />
          </motion.a>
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
            href={socials.find((s) => s.label === "Telegram")?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-[#26A5E4] transition-colors duration-300"
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Telegram"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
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
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
