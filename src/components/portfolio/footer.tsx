"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { profile as profileEn } from "@/lib/data";
import { useContent, useUi } from "./lang-provider";
import { MessageCircle, Mail } from "lucide-react";

const GooeyBlob = dynamic(
  () => import("./gooey-blob").then((m) => m.GooeyBlob),
  { ssr: false },
);

/* ------------------------------------------------------------------ */
/*  Footer — giant "Let's create / something real." with WebGL gooey   */
/*  blob, get-in-touch card, white card with SVG signature             */
/*  that draws itself (strokeDashoffset 920 → 0 over 1.8s) plus the    */
/*  five link columns and social row.                                  */
/* ------------------------------------------------------------------ */

function Signature() {
  const reduced = useReducedMotion() ?? false;
  const t = useUi();
  const { footerIntro, profile } = useContent();

  return (
    <div className="relative -ms-2 w-fit max-w-full" aria-label={t.signature(profile.name)}>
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

const whatsapp = profileEn.phones[0];

export function Footer() {
  const { footerColumns, footerIntro, profile } = useContent();
  const t = useUi();
  const footerRef = useRef<HTMLElement>(null);
  const [showBlob, setShowBlob] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const syncTheme = () => setIsDark(document.documentElement.classList.contains("dark"));
    syncTheme();
    const mo = new MutationObserver(syncTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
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
      io?.disconnect();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="w-full overflow-x-clip bg-neutral-100 dark:bg-black pt-10 md:pt-20 pb-6 md:pb-10 px-4 md:px-10 border-t border-black/5 dark:border-neutral-900 transition-colors duration-500"
      id="guestbook"
    >
      {/* headline + blob | get-in-touch card */}
      <div className="flex flex-col min-[90rem]:flex-row justify-between items-start min-[90rem]:items-end gap-8 min-[90rem]:gap-10 mb-12 md:mb-32">
        <div className="relative flex flex-row items-end justify-between w-full min-[90rem]:flex-1 gap-2">
          <h2 className="relative z-10 isolate text-4xl sm:text-5xl md:text-7xl 2xl:text-8xl font-medium text-neutral-900 dark:text-white tracking-tight leading-[0.9] font-clash">
            <span className="relative inline-block">
              <span className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[2.4em] -translate-x-1/2 -translate-y-1/2 opacity-75" aria-hidden="true">
                {showBlob && <GooeyBlob backgroundColor={isDark ? "#000000" : "#f5f5f5"} />}
              </span>
              {footerIntro.headingTop.split(" ")[0]}
            </span>
            {footerIntro.headingTop.slice(footerIntro.headingTop.split(" ")[0].length)}
            <br />
            <span className="text-neutral-500">{footerIntro.headingBottom}</span>
          </h2>
        </div>

        <div className="relative z-10 w-full min-[90rem]:w-[520px] flex-shrink-0 flex flex-col gap-5 rounded-3xl border border-black/5 dark:border-white/10 bg-white dark:bg-[#0A0A0A] p-8 md:p-12 shadow-sm dark:shadow-none transition-colors duration-500">
          <span className="flex w-fit items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900/50 px-3 py-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-300 font-outfit">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-green-500" />
            </span>
            {profile.availability}
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-neutral-900 dark:text-white font-clash">
              {t.getInTouch}
            </h3>
            <p className="text-sm md:text-lg leading-relaxed text-neutral-500 dark:text-neutral-400 font-fjalla">
              {footerIntro.contactBlurb}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row min-[90rem]:flex-col gap-3">
            <a
              href={`https://wa.me/${whatsapp.number.slice(1)}?text=${encodeURIComponent(footerIntro.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:flex-1 min-[90rem]:flex-none inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-green-600 px-6 text-base font-semibold text-white transition-colors hover:bg-green-500 font-outfit"
            >
              <MessageCircle className="size-4" />
              {t.messageWhatsapp}
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="sm:flex-1 min-[90rem]:flex-none inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-black/15 dark:border-white/20 px-6 text-base font-semibold text-neutral-900 dark:text-white transition-colors hover:bg-black/5 dark:hover:bg-white/10 font-outfit"
            >
              <Mail className="size-4" />
              {t.sendAnEmail}
            </a>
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
                        <span className="absolute start-0 bottom-0 w-full h-[1px] bg-black dark:bg-white origin-left rtl:origin-right scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                      </span>
                      <svg
                        className="w-3 h-3 text-neutral-900 dark:text-white opacity-0 -translate-x-2 rtl:translate-x-2 rtl:-scale-x-100 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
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

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-black/5 dark:border-neutral-900 transition-colors duration-500">
        <p className="text-neutral-500 text-sm font-fjalla">
          {t.rights(profile.name)}
        </p>
      </div>
    </footer>
  );
}
