"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/lib/data";
import { MockShot } from "./hero";

/**
 * The work reel — giant pink letter rows slide behind, while a horizontal
 * strip of project cards is driven by vertical scroll (like the original).
 */
export function Work() {
  const ref = useRef<HTMLElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref });

  useEffect(() => {
    const measure = () => {
      if (!reelRef.current) return;
      const over = reelRef.current.scrollWidth - window.innerWidth + 96;
      setRange(Math.max(over, 0));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const x = useTransform(scrollYProgress, [0, 1], [0, -range]);
  const l1 = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const l2 = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);
  const l3 = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const l4 = useTransform(scrollYProgress, [0, 1], ["-9%", "0%"]);

  const rows = [
    { letter: "W", x: l1 },
    { letter: "O", x: l2 },
    { letter: "R", x: l3 },
    { letter: "K", x: l4 },
  ];

  return (
    <section
      id="work"
      ref={ref}
      aria-label="Work"
      className="relative bg-night"
      style={{ height: "620lvh" }}
      data-dock-night
    >
      <div className="sticky top-0 isolate h-[100lvh] overflow-hidden">
        {/* giant letter rows */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 flex flex-col justify-around py-2"
        >
          {rows.map((row) => (
            <div key={row.letter} className="flex items-center overflow-hidden">
              <motion.span
                style={{ x: row.x, color: "#FF007F" }}
                className="whitespace-nowrap text-[19lvh] font-medium leading-none tracking-[-0.04em]"
              >
                {row.letter.repeat(40)}
              </motion.span>
            </div>
          ))}
        </div>

        {/* heading chip */}
        <div className="wrap pointer-events-none absolute left-1/2 top-24 z-20 -translate-x-1/2 text-center">
          <p className="t-micro inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-ink">
            <span className="h-2 w-2 rounded-full" style={{ background: "#FF007F" }} aria-hidden="true" />
            The work · {projects.length} projects
          </p>
        </div>

        {/* horizontal reel */}
        <div className="absolute top-1/2 z-10 w-full -translate-y-1/2">
          <motion.div
            ref={reelRef}
            style={{ x }}
            className="flex w-max items-center gap-[5vw] pl-[4vw] pr-[10vw]"
          >
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: Math.min(i * 0.04, 0.3) }}
              className="shrink-0"
            >
              <a
                aria-label={`${p.name} — ${p.status}`}
                href={p.href ?? "#"}
                className="group flex shrink-0 flex-col rounded-[24px] bg-white p-2 transition-transform duration-500 ease-out hover:-translate-y-1.5 aspect-[16/10] h-[30lvh] md:h-[42lvh]"
              >
                <span className="relative block w-full grow overflow-hidden rounded-[16px] bg-sandstone">
                  <MockShot
                    from={p.thumb[0]}
                    to={p.thumb[1]}
                    glyph={p.glyph}
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="flex shrink-0 items-center gap-2 px-1.5 pb-0.5 pt-2.5">
                  <span
                    className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[9px] font-semibold text-white"
                    style={{
                      background: `linear-gradient(160deg, ${p.thumb[0]}, ${p.thumb[1]})`,
                    }}
                    aria-hidden="true"
                  >
                    {p.glyph}
                  </span>
                  <span className="t-micro min-w-0 truncate text-ink">{p.name}</span>
                  <span
                    className="t-micro ml-auto shrink-0 whitespace-nowrap"
                    style={{ color: p.accent }}
                  >
                    {p.status}
                  </span>
                </span>
              </a>
            </motion.div>
          ))}

          {/* end card */}
          <a
            href="#contact"
            className="pill group h-[30lvh] w-auto shrink-0 flex-col justify-center gap-4 rounded-[24px] bg-grass px-10 text-ink transition-transform duration-500 hover:-translate-y-1.5 md:h-[42lvh]"
          >
            <span className="t-heading-sm max-w-[10ch] text-left leading-tight">
              Have a build in mind?
            </span>
            <span className="t-micro flex items-center gap-2 text-left">
              Start a project
              <span className="h-2 w-2 rounded-full bg-ink transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
