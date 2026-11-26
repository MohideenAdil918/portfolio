"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { methodSteps, toolbox } from "@/lib/data";

/**
 * "How I build" — night band with a winding road that draws itself on scroll.
 * Stations (pills) sit on the curve, alternating up / down like the original.
 */
export function Method() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const roadLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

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
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="t-heading-lg mt-5 max-w-[20ch]"
          >
            AI-assisted builds. Hands-on coding.
          </motion.h2>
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
                      ease: [0.22, 1, 0.36, 1],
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

        {/* toolbox marquee */}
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
