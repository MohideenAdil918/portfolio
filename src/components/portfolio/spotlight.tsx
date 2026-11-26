"use client";

import { motion } from "framer-motion";
import { spotlight, projects } from "@/lib/data";
import { MockShot } from "./hero";
import { SplitReveal } from "./motion-primitives";

/**
 * "Inside a live build" — a featured case study with numbered panels,
 * plus the repeating keyword marquee from the original site.
 */
export function Spotlight() {
  const featured = projects[0];
  const ease = [0.22, 1, 0.36, 1] as const;
  const marquee = [...spotlight.marquee, ...spotlight.marquee];

  return (
    <section id="spotlight" aria-label="Inside a live build" className="band relative overflow-hidden bg-cream">
      <div className="wrap grid grid-cols-1 gap-y-12 lg:grid-cols-[1fr_1.35fr] lg:gap-x-16">
        {/* left rail */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="t-micro flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
            {spotlight.eyebrow}
          </p>
          <h2 className="t-heading mt-6 max-w-[18ch]">
            <SplitReveal text="Start with the interface." />
          </h2>
          <p className="t-sm mt-4 max-w-[42ch] text-stone">
            {spotlight.caseStudyText}
          </p>
          <div className="mt-6 overflow-hidden rounded-[24px] border border-ink/10 bg-white p-2">
            <div className="aspect-[16/10] overflow-hidden rounded-[16px]">
              <MockShot from={featured.thumb[0]} to={featured.thumb[1]} glyph={featured.glyph} />
            </div>
            <p className="t-micro flex items-center justify-between px-2 py-2.5 text-ink">
              {spotlight.project}
              <span className="tnum" style={{ color: "#FF007F" }}>
                {spotlight.count}
              </span>
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a href={featured.href ?? "#"} className="pill bg-ink text-cream">
              {spotlight.caseCta}
              <span className="h-2 w-2 rounded-full bg-grass" aria-hidden="true" />
            </a>
            <a href={featured.href ?? "#"} className="pill border-2 border-ink/15 bg-white text-ink">
              {spotlight.visitCta}
            </a>
          </div>
          {/* parthh.in-style tech chips */}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
            {featured.tags.map((t) => (
              <li
                key={t}
                className="t-micro rounded-full border border-ink/10 bg-white px-3 py-1.5 text-stone"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* numbered panels */}
        <ol role="list" className="flex flex-col gap-4">
          {spotlight.panels.map((panel, i) => (
            <motion.li
              key={panel.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease }}
              className="pillow p-[clamp(24px,3vw,40px)]"
            >
              <div className="flex items-baseline justify-between gap-6">
                <span className="tnum t-micro text-stone">
                  0{i + 1} / PRODUCT STUDY
                </span>
                <span
                  className="tnum t-heading-lg text-[clamp(1.6rem,3vw,2.6rem)] leading-none"
                  style={{ color: ["#FF007F", "#23AEFE", "#FF705D", "#8a7000", "#2ba0ff"][i % 5] }}
                  aria-hidden="true"
                >
                  0{i + 1}
                </span>
              </div>
              <h3 className="t-heading-sm mt-5">{panel.title}</h3>
              <p className="t-sm mt-2 max-w-[52ch] text-stone">{panel.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* keyword marquee */}
      <div className="mt-16 border-y border-ink/10 py-4" aria-hidden="true">
        <div className="marquee-track" style={{ "--marquee-dur": "28s" } as React.CSSProperties}>
          {[0, 1].map((half) => (
            <div key={half} className="flex w-max items-center">
              {marquee.map((word, i) => (
                <span
                  key={`${half}-${i}`}
                  className="t-micro flex items-center whitespace-nowrap text-ink/70"
                >
                  <span className="px-4">{word}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
