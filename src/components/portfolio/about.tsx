"use client";

import { useEffect, useRef, useState } from "react";
import { skillset } from "@/lib/data";
import { asset } from "@/lib/asset";
import { useContent, useUi } from "./lang-provider";

/* ------------------------------------------------------------------ */
/*  About — merged "A QUICK GLANCE / One expert" section: 3D carousel  */
/*  left; heading, bio, numbered points, stack chips and CTA right.    */
/*  3D carousel: rotating (rotateY = position·120°, translateZ 150px on    */
/*  the ring, active card scaled 1.1 — auto-advances every 2s).        */
/* ------------------------------------------------------------------ */

function Card({ position, index }: { position: number; index: number }) {
  const { aboutCarousel } = useContent();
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
          className="h-full w-full object-cover object-top"
          draggable={false}
        />
      </div>
    </div>
  );
}

function Carousel3D() {
  const { aboutCarousel } = useContent();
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

const chipDisplay: Record<string, string> = { NextJS: "Next.js", ReactJS: "React" };
const extraIcons: Record<string, string> = { GSAP: asset("/icons/gsap.svg") };

function StackChip({ name }: { name: string }) {
  const skill = skillset.find((s) => s.name === name);
  const cls = "size-4 object-contain";
  const extra = extraIcons[name];
  return (
    <li className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1.5 font-outfit text-sm text-neutral-700 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:text-neutral-200 dark:shadow-none">
      {extra && <img src={extra} alt="" width={16} height={16} loading="lazy" decoding="async" className={cls} />}
      {skill &&
        (skill.iconLight ? (
          <>
            <img src={skill.iconLight} alt="" width={16} height={16} loading="lazy" decoding="async" className={`${cls} dark:hidden`} />
            <img src={skill.icon} alt="" width={16} height={16} loading="lazy" decoding="async" className={`${cls} hidden dark:block`} />
          </>
        ) : (
          <img
            src={skill.icon}
            alt=""
            width={16}
            height={16}
            loading="lazy"
            decoding="async"
            className={`${cls} ${skill.invertInLight ? "invert dark:invert-0" : skill.invertInDark ? "dark:invert" : ""}`}
          />
        ))}
      {chipDisplay[name] ?? name}
    </li>
  );
}

export function About() {
  const { aboutIntro } = useContent();
  const t = useUi();
  return (
    <section className="cv-auto relative w-full z-30 mt-12 md:mt-20 px-4 sm:px-6 lg:px-8" id="about">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* 3D carousel */}
        <div className="flex justify-center">
          <div className="relative h-[250px] w-[200px] sm:h-[320px] sm:w-[250px] md:h-[380px] md:w-[300px] lg:h-[400px] lg:w-[280px] xl:h-[450px] xl:w-[320px]" dir="ltr">
            <div className="relative h-full w-full">
              <Carousel3D />
            </div>
          </div>
        </div>

        <div className="font-outfit">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-white/70 md:text-sm">
            {aboutIntro.label}
          </p>
          <h2 className="flex flex-wrap items-baseline gap-x-3 text-4xl font-bold text-neutral-900 dark:text-white sm:text-5xl lg:text-6xl">
            <span>{aboutIntro.headingPlain}</span>
            <span className="work-text">{aboutIntro.headingAccent}</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-neutral-600 dark:text-white/70 md:text-lg">
            {aboutIntro.paragraph}
          </p>

          <ol className="mt-8 flex flex-col gap-4">
            {aboutIntro.points.map((p, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="mt-0.5 font-nyght text-2xl leading-none text-neutral-400 dark:text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-base text-neutral-700 dark:text-white/80">{p}</span>
              </li>
            ))}
          </ol>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label={t.techStack} dir="ltr">
            {aboutIntro.stack.map((n) => (
              <StackChip key={n} name={n} />
            ))}
          </ul>

              <a
                href={aboutIntro.ctaLink}
                className="group flex w-fit font-outfit items-center justify-center gap-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 mt-8"
              >
                {aboutIntro.ctaText}
                <div dir="ltr" className="size-6 overflow-hidden rounded-full border border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-white/5 duration-500 group-hover:bg-neutral-200 dark:group-hover:bg-white/10">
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
                        className="m-auto size-[14px] rtl:-scale-x-100"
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
                        className="m-auto size-[14px] rtl:-scale-x-100"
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
      </div>
    </section>
  );
}
