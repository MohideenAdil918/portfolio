"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { methodSteps, toolbox } from "@/lib/data";
import { EASE, SplitReveal } from "./motion-primitives";

/**
 * "How I build" — night band with a winding road that draws itself on scroll.
 * Stations (pills) sit on the curve; a white traveler dot rides the road,
 * sampled from the real path geometry (like the original's data-traveller).
 */
export function Method() {
  const ref = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const roadLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  // sample the road once, then ride it imperatively on scroll (no re-renders)
  const pathReadyRef = useRef<{ xs: number[]; ys: number[] } | null>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const L = p.getTotalLength();
    const N = 90;
    const xs: number[] = [];
    const ys: number[] = [];
    for (let i = 0; i <= N; i++) {
      const pt = p.getPointAtLength((L * i) / N);
      xs.push(pt.x);
      ys.push(pt.y);
    }
    pathReadyRef.current = { xs, ys };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const s = pathReadyRef.current;
    const dot = dotRef.current;
    if (!s || !dot) return;
    const t = Math.min(Math.max(v / 0.8, 0), 1);
    const idx = t * (s.xs.length - 1);
    const i0 = Math.floor(idx);
    const i1 = Math.min(i0 + 1, s.xs.length - 1);
    const f = idx - i0;
    const x = s.xs[i0] + (s.xs[i1] - s.xs[i0]) * f;
    const y = s.ys[i0] + (s.ys[i1] - s.ys[i0]) * f;
    dot.style.left = `${(x / 1200) * 100}%`;
    dot.style.top = `${(y / 520) * 100}%`;
    dot.style.opacity = v > 0.02 && v < 0.8 ? "1" : "0";
  });

  return (
    <section
      id="method"
      data-dock-night
      ref={ref}
      aria-label="How I build"
      className="relative min-h-[170lvh] scroll-mt-16 bg-night text-cream"
    >
      <div className="sticky top-0 flex min-h-[100lvh] flex-col justify-center overflow-hidden pt-[clamp(56px,8vh,90px)] pb-16">
        <div className="wrap w-full">
          <p className="t-micro flex items-center gap-2.5 text-fog">
            <span className="h-2 w-2 rounded-full bg-grass" aria-hidden="true" />
            How I build
          </p>
          <h2 className="t-heading-lg mt-5 max-w-[20ch]">
            <SplitReveal text="AI-assisted builds. Hands-on coding." />
          </h2>
        </div>

        <div className="wrap mt-6 w-full md:mt-10">
          <div className="relative h-[clamp(220px,34lvh,380px)] w-full">
            <svg
              viewBox="0 0 1200 520"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                ref={pathRef}
                d="M90 140 C 190 140 230 380 330 380 S 500 140 600 140 S 770 380 870 380 S 1010 140 1110 140"
                stroke="var(--color-night-soft)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <motion.path
                d="M90 140 C 190 140 230 380 330 380 S 500 140 600 140 S 770 380 870 380 S 1010 140 1110 140"
                stroke="var(--color-grass)"
                strokeWidth="10"
                strokeLinecap="round"
                style={{ pathLength: roadLength }}
              />
            </svg>

            {/* traveler dot riding the road */}
            <div
              ref={dotRef}
              style={{ left: "7.5%", top: "26.9%", opacity: 0 }}
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
            >
              <span className="block h-3.5 w-3.5 rounded-full border-[3px] border-grass bg-white shadow-[0_2px_10px_rgba(0,0,0,0.35)]" />
            </div>

            <ol
              role="list"
              aria-label="Delivery loop"
              className="absolute inset-0"
            >
              {methodSteps.map((step, i) => (
                <li
                  key={step.n}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-3 py-2 text-center text-ink sm:px-5 sm:py-2.5 lg:w-[18%] lg:max-w-[220px] lg:rounded-[24px]"
                  style={{
                    left: `${7.5 + i * 21.25}%`,
                    top: i % 2 === 0 ? "26.9%" : "73.1%",
                  }}
                >
                  <motion.span
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.12 * i,
                      ease: EASE,
                    }}
                    className="block"
                  >
                    <span className="block whitespace-nowrap text-[12px] font-medium sm:text-[15px]">
                      {step.n} · {step.title}
                    </span>
                    <span className="t-micro mt-1.5 hidden whitespace-normal text-stone lg:block">
                      {step.note}
                    </span>
                  </motion.span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* toolbox */}
        <div className="wrap mt-8 w-full md:mt-12">
          <p className="t-micro text-fog">Working with</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {toolbox.map((t) => (
              <span
                key={t.name}
                className="pill border border-cream/15 bg-night-soft text-cream"
              >
                <span className="h-2 w-2 rounded-full bg-grass" aria-hidden="true" />
                <span className="t-label">{t.name}</span>
                <span className="t-micro hidden text-fog sm:inline">{t.note}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
