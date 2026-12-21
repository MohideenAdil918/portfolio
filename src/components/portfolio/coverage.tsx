"use client";

import { useRef, useState } from "react";
import { MotionConfig, motion, useInView } from "framer-motion";
import { useContent, useUi } from "./lang-provider";
import { SectionHeading } from "./designs-gallery";
import { LAND, NEIGHBOURS } from "@/lib/emirates-map-paths";

const GRID_X = [20, 120, 220, 320, 420, 520, 620];
const GRID_Y = [30, 130, 230, 330, 430];

export function Coverage() {
  const { coverage } = useContent();
  const t = useUi();
  const [active, setActive] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(mapRef, { once: true, margin: "0px 0px -12% 0px" });
  const on = (key: string) => ({
    onMouseEnter: () => setActive(key),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(key),
    onBlur: () => setActive(null),
  });

  return (
    <MotionConfig reducedMotion="user">
      <section id="coverage" className="bg-neutral-50 pb-16 font-outfit dark:bg-black md:pb-24">
        <SectionHeading eyebrow={coverage.eyebrow} plain={coverage.headingPlain} accent={coverage.headingAccent} />
        <p className="mx-auto -mt-4 mb-10 max-w-2xl px-4 text-center text-sm leading-relaxed text-neutral-600 dark:text-gray-300 sm:text-base">
          {coverage.intro}
        </p>
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
          <div ref={mapRef} data-in={inView ? "" : undefined} dir="ltr" className="mx-auto w-full max-w-2xl">
            <svg viewBox="0 0 640 460" role="img" aria-label={t.coverageMap} className="emap h-auto w-full overflow-visible">
              <defs>
                <radialGradient id="uae-map-fade" cx="0.56" cy="0.5" r="0.62">
                  <stop offset="0.5" stopColor="#fff" />
                  <stop offset="1" stopColor="#000" />
                </radialGradient>
                <mask id="uae-map-mask">
                  <rect width="640" height="460" fill="url(#uae-map-fade)" />
                </mask>
              </defs>
              <g mask="url(#uae-map-mask)" aria-hidden="true">
                <g strokeDasharray="2 6" className="stroke-black/15 dark:stroke-white/15">
                  {GRID_X.map((x) => (
                    <line key={x} x1={x} x2={x} y1="0" y2="460" />
                  ))}
                  {GRID_Y.map((y) => (
                    <line key={y} y1={y} y2={y} x1="0" x2="640" />
                  ))}
                </g>
                {NEIGHBOURS.map((p) => (
                  <path key={p.slice(0, 12)} d={p} strokeWidth="1" className="fill-black/[0.03] stroke-black/10 dark:fill-white/[0.04] dark:stroke-white/15" />
                ))}
              </g>
              <motion.path
                d={LAND}
                strokeWidth="1.4"
                strokeLinejoin="round"
                strokeDasharray="2428.5"
                className="fill-black/[0.06] stroke-neutral-900 dark:fill-white/[0.08] dark:stroke-white"
                initial={{ strokeDashoffset: 2428, fillOpacity: 0 }}
                animate={inView ? { strokeDashoffset: 0, fillOpacity: 1 } : undefined}
                transition={{
                  strokeDashoffset: { duration: 1.9, delay: 0.06, ease: [0.65, 0, 0.35, 1] },
                  fillOpacity: { duration: 0.92, delay: 1.3, ease: "easeOut" },
                }}
              />
              {coverage.regions.map((r, i) => {
                const isActive = active === r.key;
                const dim = active && !isActive ? "opacity-30" : "";
                return (
                  <g key={r.key} transform={`translate(${r.pin.x} ${r.pin.y})`} className={`transition-opacity ${dim}`}>
                    <g className="emap-pin-in" style={{ ["--i" as string]: i }}>
                      <circle r="16" className="emap-pulse fill-orange-500" />
                      <line
                        x1="0"
                        y1="0"
                        x2={r.label.x - r.pin.x + (r.label.anchor === "end" ? 6 : -6)}
                        y2={r.label.y - r.pin.y - 6}
                        className="stroke-neutral-900/40 dark:stroke-white/40"
                      />
                      <circle r={isActive ? 7 : 5} strokeWidth="2" className="fill-orange-500 stroke-neutral-50 transition-[r] dark:stroke-black" />
                      <text
                        x={r.label.x - r.pin.x}
                        y={r.label.y - r.pin.y}
                        textAnchor={r.label.anchor}
                        className="fill-neutral-900 text-[19px] font-semibold dark:fill-white md:text-[17px]"
                        style={{ fontFamily: "var(--font-outfit), sans-serif", letterSpacing: "-0.01em" }}
                      >
                        {r.name}
                      </text>
                      {/* hit area for hover/focus */}
                      <circle r="14" fill="transparent" tabIndex={0} role="button" aria-label={r.name} className="cursor-pointer outline-none" {...on(r.key)} />
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          <ul className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
            {coverage.regions.map((r) => (
              <li key={r.key}>
                <button
                  type="button"
                  {...on(r.key)}
                  aria-label={r.name}
                  className={`flex w-full items-center gap-4 px-2 py-4 text-start transition-colors ${active === r.key ? "bg-black/5 dark:bg-white/5" : ""}`}
                >
                  <span className="text-xl font-semibold text-neutral-900 dark:text-white sm:text-2xl">{r.name}</span>
                </button>
              </li>
            ))}
            <li className="flex items-center gap-4 px-2 py-4">
              <span className="text-xl font-semibold text-neutral-900 dark:text-white sm:text-2xl">{t.worldwide}</span>
              <span className="ms-auto text-end text-sm text-neutral-600 dark:text-gray-300">{coverage.worldwide.join(" · ")}</span>
            </li>
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
