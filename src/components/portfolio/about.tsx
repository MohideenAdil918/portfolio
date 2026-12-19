"use client";

import { useEffect, useRef, useState } from "react";
import { aboutCarousel, aboutIntro, socials } from "@/lib/data";

/* ------------------------------------------------------------------ */
/*  About — "A QUICK GLANCE" + headline with gradient italic accent,   */
/*  paragraphs with social icons, double-arrow CTA, and the 3D         */
/*  rotating carousel (rotateY = position·120°, translateZ 150px on    */
/*  the ring, active card scaled 1.1 — auto-advances every 2s).        */
/* ------------------------------------------------------------------ */

function Card({ position, index }: { position: number; index: number }) {
  const item = aboutCarousel[index];
  const visible = position >= 0 && position < 3;
  const angle = (position * 120) % 360;

  return (
    <div
      className="absolute inset-0 transition-[transform,opacity] duration-700 ease-in-out"
      style={{
        transform: `rotateY(${angle}deg) translateZ(${visible ? 150 : 0}px) scale(${
          visible ? (position === 1 ? 1.1 : 0.9) : 0.8
        })`,
        opacity: visible ? 1 : 0,
        zIndex: position === 1 ? 10 : 5,
      }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-3xl bg-white/10 backdrop-blur-sm">
        <img
          src={item.src}
          alt={item.alt}
          width={400}
          height={560}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          draggable={false}
        />
      </div>
    </div>
  );
}

function Carousel3D() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const len = aboutCarousel.length;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") setActive((v) => (v + 1) % len);
    }, 2000);
    return () => clearInterval(id);
  }, [inView, len]);

  return (
    <div ref={wrapRef} className="relative h-full w-full" style={{ perspective: "1000px" }}>
      <div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
        {aboutCarousel.map((_, i) => {
          const pos = (i - active + len) % len;
          return <Card key={i} position={pos} index={i} />;
        })}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section className="relative w-full z-30 mt-12 md:mt-20 px-4 sm:px-6 lg:px-8" id="about">
      <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-12 xl:gap-16">
            <div className="w-full lg:w-1/2 xl:w-3/5">
              <h2
                className="relative z-2 mb-6 md:mb-8 lg:mb-12 font-medium tracking-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center lg:text-left text-balance"
                style={{
                  textShadow:
                    "rgba(255, 255, 255, 0.05) 0px 4px 8px, rgba(255, 255, 255, 0.25) 0px 8px 30px",
                }}
              >
                <p className="mb-2 md:mb-3 text-xs font-outfit tracking-widest text-white/70 dark:text-white/70 text-neutral-500 uppercase md:text-sm font-semibold">
                  {aboutIntro.label}
                </p>
                <span>
                  <span className="text-neutral-900 dark:text-white font-outfit font-semibold">
                    {aboutIntro.headline}
                  </span>
                  <span className="text-colorfull animate-gradient-x font-nyght tracking-wide">
                    {aboutIntro.headlineHighlight}
                  </span>
                </span>
              </h2>

              <div className="relative z-5 flex flex-col gap-y-4 md:gap-y-6 lg:gap-y-6 xl:gap-y-8 text-center text-sm sm:text-base md:text-lg lg:text-base xl:text-lg font-light tracking-wider text-neutral-600 dark:text-white/70 lg:text-left max-w-none lg:max-w-full xl:max-w-[550px] font-outfit leading-relaxed">
                {aboutIntro.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <div className="flex gap-3 justify-center lg:justify-start -mt-2 md:-mt-4">
                  {["LinkedIn", "GitHub", "X"]
                    .map((label) => socials.find((s) => s.label === label))
                    .filter((s): s is (typeof socials)[number] => Boolean(s))
                    .map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-400 dark:text-neutral-300 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
                      aria-label={s.label}
                    >
                      <svg
                        stroke="currentColor"
                        fill="none"
                        strokeWidth="1.5"
                        viewBox="0 0 24 24"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        height="20"
                        width="20"
                        className="stroke-1"
                      >
                        {s.label === "GitHub" ? (
                          <>
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                          </>
                        ) : s.label === "LinkedIn" ? (
                          <>
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect width="4" height="12" x="2" y="9" />
                            <circle cx="4" cy="4" r="2" />
                          </>
                        ) : (
                          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                        )}
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              <a
                href={aboutIntro.ctaLink}
                className="group flex w-fit mx-auto lg:mx-0 font-outfit items-center justify-center gap-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 mt-6 md:mt-8 lg:mt-10 lg:justify-start"
              >
                {aboutIntro.ctaText}
                <div className="size-6 overflow-hidden rounded-full border border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-white/5 duration-500 group-hover:bg-neutral-200 dark:group-hover:bg-white/10">
                  <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                    <span className="flex size-6">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="m-auto size-[14px]"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                    <span className="flex size-6">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="m-auto size-[14px]"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </a>
            </div>

            {/* 3D carousel */}
            <div className="w-full lg:w-1/2 xl:w-2/5 flex justify-center lg:justify-end xl:justify-center">
              <div className="relative h-[250px] w-[200px] sm:h-[320px] sm:w-[250px] md:h-[380px] md:w-[300px] lg:h-[400px] lg:w-[280px] xl:h-[450px] xl:w-[320px] lg:mt-24 lg:ml-8 xl:ml-12">
                <div className="relative h-full w-full">
                  <Carousel3D />
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
