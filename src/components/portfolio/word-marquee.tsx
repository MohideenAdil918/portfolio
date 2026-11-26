"use client";

import { qualities } from "@/lib/data";
import { StarGlyph } from "./motion-primitives";

/* ------------------------------------------------------------------ */
/*  Qualities marquee — parthh.in's "User-Friendly ★ Adaptive ★ …"     */
/*  band: uppercase tracked words with star separators on a dark       */
/*  strip, looping in both directions.                                 */
/* ------------------------------------------------------------------ */

function Row({ reverse }: { reverse: boolean }) {
  return (
    <div
      className={`marquee-track ${reverse ? "reverse" : ""}`}
      style={{ "--marquee-dur": reverse ? "44s" : "36s" } as React.CSSProperties}
    >
      {[0, 1].map((rep) => (
        <div key={rep} className="inline-flex items-center">
          {qualities.map((q, i) => (
            <span key={`${q}-${rep}-${i}`} className="inline-flex items-center gap-2 lg:gap-4">
              <span className="whitespace-nowrap px-2 text-sm md:text-lg lg:text-xl font-semibold uppercase tracking-[0.2em] text-gray-50">
                {q}
              </span>
              <StarGlyph
                className="h-4 w-4 lg:w-6 lg:h-6 shrink-0"
                color={i % 3 === 0 ? "#ff8000" : i % 3 === 1 ? "#ff00cc" : "#0044ff"}
              />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function WordMarquee() {
  return (
    <section
      aria-hidden="true"
      className="overflow-hidden bg-neutral-950 dark:bg-[#050505] py-10 lg:py-14 border-y border-white/5"
    >
      <div className="space-y-8">
        <Row reverse={false} />
        <Row reverse={true} />
      </div>
    </section>
  );
}
