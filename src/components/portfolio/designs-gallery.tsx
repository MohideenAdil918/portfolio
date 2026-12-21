"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Design } from "@/lib/designs";
import { useContent, useLang, useUi } from "./lang-provider";
import { PhoneMock } from "./phone-mock";
import { ShowAllLink } from "./show-all-link";

/* ------------------------------------------------------------------ */
/*  Designs gallery — pinned section where vertical scroll drives the  */
/*  horizontal travel of the card track (md+). Below md, or with       */
/*  prefers-reduced-motion, it is a native horizontal scroller.        */
/* ------------------------------------------------------------------ */

export function SectionHeading({ plain, accent, eyebrow }: { plain?: string; accent?: string; eyebrow?: string }) {
  const { designsIntro } = useContent();
  plain ??= designsIntro.headingPlain;
  accent ??= designsIntro.headingAccent;
  return (
    <div className="w-full text-center relative pt-8 sm:pt-12 md:pt-16 pb-8 sm:pb-10 md:pb-12">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 sm:w-75 sm:h-75 md:w-100 md:h-100 opacity-20 pointer-events-none">
        <div className="absolute inset-0 rounded-full bg-linear-to-r from-purple-500/30 to-blue-500/30 blur-[60px] animate-pulse" />
      </div>
      <div className="relative flex flex-col items-center px-4">
        {eyebrow && (
          <p className="text-xs sm:text-sm uppercase tracking-wider text-neutral-500 dark:text-gray-300 mb-1 sm:mb-2 font-outfit">
            {eyebrow}
          </p>
        )}
        <div className="flex items-center">
          <h2 className="font-outfit font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-neutral-900 dark:text-white">
            {plain}
          </h2>
          <h2 className="work-text ms-1.5 sm:ms-2 md:ms-3 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
            {accent}
          </h2>
        </div>
      </div>
    </div>
  );
}

function BrowserFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-xl bg-[#1a1a1a] ring-1 ring-white/10 shadow-2xl">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#222]">
        <span className="size-2 rounded-full bg-[#ef4444]" />
        <span className="size-2 rounded-full bg-[#eab308]" />
        <span className="size-2 rounded-full bg-[#22c55e]" />
      </div>
      <img
        src={src}
        alt={alt}
        width={1440}
        height={900}
        loading="lazy"
        decoding="async"
        className="block aspect-[16/10] w-full object-cover object-top"
        draggable={false}
      />
    </div>
  );
}

const TRACK_WIDTH = "w-[82vw] sm:w-[70vw] md:w-[560px] lg:w-[640px] shrink-0 snap-center";

export function DesignCard({ design, className = TRACK_WIDTH }: { design: Design; className?: string }) {
  const t = useUi();
  const { lang } = useLang();
  return (
    <a
      dir={lang === "ar" ? "rtl" : "ltr"}
      href={design.url}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      aria-label={t.cardAria(design.name, design.tagline)}
      className={`group relative flex ${className} flex-col gap-4 rounded-3xl border border-black/10 dark:border-white/10 bg-neutral-100 dark:bg-white/5 p-4 sm:p-5 font-outfit transition-colors duration-300 hover:border-black/25 dark:hover:border-white/25`}
    >
      <div
        className="relative overflow-hidden rounded-2xl p-4 sm:p-6"
        style={{ background: `linear-gradient(135deg, ${design.accent}, ${design.accent}33 70%, transparent)` }}
      >
        {design.kind === "app" ? (
          <div className="flex justify-center gap-4">
            {[design.image, ...(design.screens ?? [])].slice(0, 2).map((src) => (
              <PhoneMock key={src} image={src} compact hover={false} className="w-28 sm:w-36 aspect-[9/19]" />
            ))}
          </div>
        ) : (
          <div className="transition-transform duration-500 group-hover:scale-[1.02]">
            <BrowserFrame src={design.image} alt={t.desktopPreview(design.name)} />
          </div>
        )}
      </div>
      <div className="flex items-end justify-between gap-3 px-1">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-neutral-500 dark:text-gray-400">
            {t.kinds[design.kind] ?? design.kind}
          </span>
          <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900 dark:text-white">{design.name}</h3>
          <p className="text-sm text-neutral-600 dark:text-gray-300">{design.tagline}</p>
        </div>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 transition-colors group-hover:bg-black/10 dark:group-hover:bg-white/10">
          <ArrowUpRight className="size-4 text-neutral-700 dark:text-white rtl:-scale-x-100" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}

/* the home gallery shows 3 websites and 2 apps, alternating; /designs lists them all */
function homeDesigns(designs: Design[]): Design[] {
  const [w, a] = [designs.filter((d) => d.kind === "website"), designs.filter((d) => d.kind === "app")];
  return [w[0], a[0], w[1], a[1], w[2]].filter(Boolean);
}

/* native swipe / overflow scroller (mobile and reduced motion) */
function NativeScroller() {
  const { designs } = useContent();
  return (
    <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 sm:px-6 md:gap-6">
      {homeDesigns(designs).map((d) => (
        <DesignCard key={d.slug} design={d} />
      ))}
    </div>
  );
}

const PINNED_WIDTH = "w-[min(640px,calc((100svh-430px)*1.6))] shrink-0 snap-center";

function PinnedTrack() {
  const { designs } = useContent();
  const t = useUi();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { damping: 30, stiffness: 100, mass: 0.5 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  return (
    <div ref={sectionRef} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <SectionHeading />
        <motion.div dir="ltr" ref={trackRef} style={{ x }} className="flex w-max gap-6 px-[8vw] will-change-transform">
          {homeDesigns(designs).map((d) => (
            <DesignCard key={d.slug} design={d} className={PINNED_WIDTH} />
          ))}
        </motion.div>
        <div className="flex justify-center pt-6">
          <ShowAllLink href="/designs">{t.showAll}</ShowAllLink>
        </div>
      </div>
    </div>
  );
}

export function DesignsGallery() {
  const t = useUi();
  const reduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const pinned = isDesktop && !reduced;

  return (
    <section id="designs" className="relative z-30 w-full bg-neutral-50 dark:bg-black">
      {pinned ? (
        <PinnedTrack />
      ) : (
        <div className="pb-16 md:pb-24">
          <SectionHeading />
          <NativeScroller />
          <div className="flex justify-center pt-8">
            <ShowAllLink href="/designs">{t.showAll}</ShowAllLink>
          </div>
        </div>
      )}
    </section>
  );
}
