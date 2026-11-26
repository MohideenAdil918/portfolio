"use client";

import { StarGlyph } from "./motion-primitives";

const WORDS = ["DESIGN", "BUILD", "SHIP", "ITERATE", "LEARN"];

/**
 * Giant word marquee with star separators — borrowed from parthh.in's
 * "User-Friendly ★ …" ticker. Purely decorative, edge-faded with a mask.
 */
export function WordMarquee() {
  const half = (key: string) => (
    <div key={key} className="flex w-max items-center">
      {[0, 1].map((rep) =>
        WORDS.map((w, i) => (
          <span key={`${key}-${rep}-${i}`} className="flex items-center">
            <span className="t-heading-lg whitespace-nowrap px-7 text-ink/85">
              {w}
            </span>
            <StarGlyph className="h-5 w-5 shrink-0" />
          </span>
        ))
      )}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-ink/10 bg-cream py-8"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        className="marquee-track"
        style={{ "--marquee-dur": "32s" } as React.CSSProperties}
      >
        {half("a")}
        {half("b")}
      </div>
    </div>
  );
}
