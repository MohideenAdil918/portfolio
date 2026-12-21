"use client";

import { useRef } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { CodeXml, ListChecks, PenTool, Rocket, Search, type LucideIcon } from "lucide-react";
import { refHeading, refSection } from "@/lib/ref-fonts";
import { SplitWords } from "./ref-split";
import { useContent } from "./lang-provider";

/* Icon tiles: one Lucide glyph per step. */
const ICONS: LucideIcon[] = [Search, PenTool, CodeXml, ListChecks, Rocket];

const LINE =
  "before:content-[''] before:absolute before:inset-y-0 before:start-[27px] before:w-[1.5px] before:bg-[var(--rf-line)] " +
  "after:content-[''] after:absolute after:top-0 after:start-[27px] after:w-[1.5px] after:h-full after:bg-[image:var(--rf-accent)] after:origin-top after:[transform:scaleY(var(--progress,1))] " +
  "min-[1000px]:before:inset-y-auto min-[1000px]:before:top-[27px] min-[1000px]:before:inset-x-0 min-[1000px]:before:w-full min-[1000px]:before:h-[1.5px] " +
  "min-[1000px]:after:top-[27px] min-[1000px]:after:start-0 min-[1000px]:after:w-full min-[1000px]:after:h-[1.5px] min-[1000px]:after:origin-left min-[1000px]:rtl:after:origin-right min-[1000px]:after:[transform:scaleX(var(--progress,1))]";

export function Process() {
  const { processIntro, processSteps } = useContent();
  const reduced = useReducedMotion();
  const track = useRef<HTMLOListElement>(null);
  // GSAP original: scrub 0.5 from "top 78%" to "bottom 55%" of the viewport.
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 0.78", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.0005 });
  useMotionValueEvent(progress, "change", (v) => track.current?.style.setProperty("--progress", String(Math.min(1, Math.max(0, v)))));
  useMotionValueEvent(scrollYProgress, "change", (v) => reduced && track.current?.style.setProperty("--progress", String(v)));

  return (
    <section id="process" className={`cv-auto ${refSection}`}>
      <div className="mb-[clamp(48px,6vw,88px)] grid gap-7 min-[900px]:grid-cols-[minmax(0,1.35fr)_minmax(0,.9fr)] min-[900px]:items-end min-[900px]:gap-16">
        <h2 className={`${refHeading} max-w-[15ch]`}>
          <SplitWords text={processIntro.headingPlain} />
          {" "}
          <em>
            <SplitWords text={processIntro.headingAccent} start={4} />
          </em>
          <SplitWords text="." start={6} />
        </h2>
        <div className="grid max-w-[36rem] content-end justify-items-start gap-[22px] text-[var(--rf-ink-2)]">
          <p className="text-pretty">{processIntro.intro}</p>
        </div>
      </div>
      <ol ref={track} style={{ "--progress": 0 } as React.CSSProperties} className={`relative isolate grid list-none gap-[18px] min-[1000px]:grid-cols-5 min-[1000px]:gap-7 ${LINE}`}>
        {processSteps.map((s, i) => {
          const Icon = ICONS[i];
          return (
            <motion.li
              key={s.title}
              initial={reduced ? false : { y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -18% 0px" }}
              transition={{ duration: 0.9, ease: [0.215, 0.61, 0.355, 1], delay: i * 0.12 }}
              className="relative z-[1] grid gap-[10px] ps-[76px] pb-[22px] min-[1000px]:gap-[14px] min-[1000px]:p-0"
            >
              <div className="contents min-[1000px]:mb-[18px] min-[1000px]:flex min-[1000px]:items-center min-[1000px]:justify-between">
                <span className="font-[family-name:var(--rf-mono)] text-xs leading-[1.65] text-[var(--rf-muted)] min-[1000px]:order-2 min-[1000px]:relative min-[1000px]:z-[1] min-[1000px]:rounded-full min-[1000px]:bg-[var(--rf-paper)] min-[1000px]:px-[10px] min-[1000px]:py-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute start-0 top-0 z-[1] grid size-14 place-items-center overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-sm dark:border-white/15 dark:bg-neutral-900 min-[1000px]:relative"
                >
                  <Icon className="relative size-8 text-neutral-900 dark:text-white" strokeWidth={1.75} />
                </span>
              </div>
              <h3 className="font-[family-name:var(--rf-display)] font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--rf-ink)] text-balance text-[clamp(1.4rem,1.2rem+.9vw,2rem)]">
                {s.title}
              </h3>
              <p className="max-w-[36ch] text-pretty text-[var(--rf-ink-2)]">{s.text}</p>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
