"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, PenLine } from "lucide-react";
import { curtainsIntro } from "@/lib/data";
import { PhoneMock } from "./phone-mock";
import { screenAccent } from "./screen-mock";

/* ------------------------------------------------------------------ */
/*  LiveTouch — "Behind the Curtains / Decoding logic && the lyrics":  */
/*  3 cards — product promo with gradient arcs, guestbook/signature    */
/*  card with avatar stack, and a live-stats card.                     */
/* ------------------------------------------------------------------ */

function ArcBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden mix-blend-screen"
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 900 700" fill="none" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="arc-stroke" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1f0006" stopOpacity="0" />
            <stop offset="10%" stopColor="#6a0d0e" stopOpacity="0.92" />
            <stop offset="28%" stopColor="#b31614" stopOpacity="1" />
            <stop offset="50%" stopColor="#cd1c18" />
            <stop offset="72%" stopColor="#b31614" stopOpacity="1" />
            <stop offset="90%" stopColor="#6a0d0e" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#1f0006" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[
          "M 40 700 Q 450 210 860 700",
          "M 120 700 Q 450 320 780 700",
          "M 220 700 Q 450 440 680 700",
        ].map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="url(#arc-stroke)"
            strokeWidth={i === 0 ? 2.4 : 1.6}
            fill="none"
            initial={{ pathLength: 0.12, opacity: 0.5 }}
            animate={{ pathLength: [0.12, 0.95, 0.12], opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
          />
        ))}
      </svg>
    </div>
  );
}

function PromoCard() {
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-black/10 bg-white transition-all duration-500 hover:border-black/20 dark:border-white/[0.08] dark:bg-black dark:hover:border-white/20">
      <ArcBackdrop />
      <div className="relative inset-0 z-20 p-6">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-[#cd1c18]" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/40 font-outfit">
            Featured build
          </span>
        </div>
        <div className="mb-auto mt-8">
          <h3 className="text-3xl font-medium leading-[1.15] tracking-tight text-neutral-950 dark:text-white md:text-4xl">
            Storefronts that <span className="text-colorfull animate-gradient-x font-nyght italic">convert.</span>
          </h3>
        </div>
        <a
          href="#work"
          className="mt-10 flex items-center justify-between group/link"
        >
          <span className="font-mono text-xs text-neutral-500 dark:text-white/30">fluxmart store</span>
          <span className="relative flex items-center gap-1.5 text-sm font-medium text-neutral-950 dark:text-white">
            Explore
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            <span className="absolute left-0 -bottom-0.5 h-px w-full bg-current scale-x-0 origin-left transition-transform duration-300 group-hover/link:scale-x-100" />
          </span>
        </a>
      </div>
    </div>
  );
}

function GuestbookCard() {
  const stack = ["#7c3aed", "#0891b2", "#b45309", "#166534", "#be123c", "#4338ca"];
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl bg-neutral-100 dark:bg-black/40 backdrop-blur-sm border border-black/10 dark:border-white/[0.08] h-full transition-all duration-300 hover:border-black/20 dark:hover:border-white/20">
      <div className="relative h-full p-6 flex flex-col">
        <div className="flex items-center gap-2">
          <PenLine size={14} className="text-neutral-500 dark:text-white/40" />
          <span className="text-sm text-neutral-500 dark:text-white/40 uppercase tracking-[0.2em] font-outfit">
            Visitors
          </span>
        </div>
        <h3 className="mt-3 text-4xl md:text-5xl font-medium text-neutral-900 dark:text-white leading-[1.1] tracking-tight">
          Leave your{" "}
          <span className="text-colorfull animate-gradient-x font-nyght italic">signature</span>
        </h3>
        <p className="mt-3 text-lg text-neutral-600 dark:text-white/50 leading-relaxed">
          Let me know you were here — a name, a note, a wave from the internet.
        </p>
        <div className="mt-auto pt-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {stack.slice(0, 4).map((c, i) => (
                <span
                  key={i}
                  className="inline-flex size-9 items-center justify-center rounded-full border-2 border-white dark:border-black font-clash font-bold text-[10px] text-white"
                  style={{ background: c }}
                >
                  {["A", "R", "K", "S"][i]}
                </span>
              ))}
            </div>
            <span className="text-base text-neutral-500 dark:text-white/30">+128 others</span>
          </div>
          <a
            href="mailto:hello@arjunmehta.dev?subject=Guestbook"
            className="runeai-gemini-btn rounded-full font-bold inline-flex items-center gap-2 border border-black/10 dark:border-white/15 bg-neutral-900 dark:bg-white text-white dark:text-black px-4 py-2.5 text-sm transition-all duration-300 hover:gap-3"
          >
            Sign Guestbook
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}

function StatsCard() {
  const stats = [
    { label: "Projects shipped", value: "12+" },
    { label: "Years building", value: "4" },
    { label: "Hackathon awards", value: "6" },
  ];
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-neutral-100 dark:bg-black/40 backdrop-blur-sm border border-black/10 dark:border-white/[0.08] h-full transition-all duration-300 hover:border-black/20 dark:hover:border-white/20">
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute right-0 bottom-0 w-[70%] h-[80%]">
          <PhoneMock screen="dashboard" accent={screenAccent.nimbus} hover={false} className="w-full h-full" />
        </div>
      </div>
      <div className="relative h-full p-6 flex flex-col">
        <span className="text-sm text-neutral-500 dark:text-white/40 uppercase tracking-[0.2em] font-outfit">
          Currently
        </span>
        <ul className="mt-4 flex flex-col gap-4">
          {stats.map((s) => (
            <li key={s.label} className="flex items-baseline justify-between border-b border-black/5 dark:border-white/5 pb-3">
              <span className="text-base font-extralight tracking-wide text-neutral-600 dark:text-zinc-300">
                {s.label}
              </span>
              <span className="font-medium text-neutral-900 dark:text-white/80 text-lg">{s.value}</span>
            </li>
          ))}
        </ul>
        <p className="mt-auto text-sm text-neutral-500 dark:text-white/40">
          Building for the web since{" "}
          <span className="font-medium text-neutral-900 dark:text-white/80">2022</span>.
        </p>
      </div>
    </div>
  );
}

export function LiveTouch() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <section className="relative w-full z-30 my-20 py-10">
      {mounted && (
        <div className="relative mx-auto w-full px-4 sm:px-6 lg:px-8">
          <h2 className="relative z-2 text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-balance text-center mb-4 md:mb-4">
            <p className="mb-3 text-xs font-outfit tracking-widest text-neutral-500 dark:text-white/70 uppercase md:text-sm">
              {curtainsIntro.eyebrow}
            </p>
            <span>
              <span className="font-semibold text-neutral-900 dark:text-white font-outfit">
                {curtainsIntro.headingPlain}
              </span>{" "}
              <span className="text-colorfull animate-gradient-x font-nyght tracking-wide">
                {curtainsIntro.headingAccent}
              </span>
            </span>
          </h2>
          <div className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="h-[350px]">
              <PromoCard />
            </div>
            <div className="h-[350px]">
              <GuestbookCard />
            </div>
            <div className="h-[350px]">
              <StatsCard />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
