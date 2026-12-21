"use client";

import { useEffect, useRef } from "react";
import { useContent, useUi } from "./lang-provider";
import { asset } from "@/lib/asset";

/* ------------------------------------------------------------------ */
/*  RibbonMarquee — two crossed red bands; the front one runs the      */
/*  CSS animate-marquee (translateX → -100% - gap, 30s) with star      */
/*  separators, exactly like the original X component.                 */
/* ------------------------------------------------------------------ */

function MarqueeRow() {
  const { qualities } = useContent();
  const t = useUi();
  return (
    <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row">
      {qualities.map((q, i) => (
        <div key={i} className="inline-flex items-center gap-2 lg:gap-4">
          <span className="text-sm leading-6 font-semibold tracking-[0.2em] text-gray-50 uppercase md:text-lg lg:text-xl font-outfit">
            {q}
          </span>
          { }
          <img
            alt={t.star}
            loading="lazy"
            width={28}
            height={28}
            decoding="async"
            src={asset("/star.svg")}
            className="w-5 lg:w-7"
            style={{ color: "transparent" }}
          />
        </div>
      ))}
    </div>
  );
}

export function RibbonMarquee() {
  const ref = useRef<HTMLElement>(null);

  /* pause the CSS marquee while off-screen (no off-screen style/paint work) */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      el.style.setProperty("--marquee-state", e.isIntersecting ? "running" : "paused");
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative w-full z-30 my-20 py-10">
      <div className="z-0 translate-y-10 rotate-6 bg-gradient-to-r from-red-600 to-red-700 py-4 opacity-60 md:rotate-3 lg:translate-y-16 lg:py-8" />
      <div className="z-2 -mx-1 flex -rotate-3 items-center justify-center overflow-x-clip bg-gradient-to-r from-red-600 to-red-700 py-1.5 lg:py-3">
        <div
          dir="ltr"
          className="group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)] flex-row [--duration:30s]"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <MarqueeRow />
          <MarqueeRow />
        </div>
      </div>
    </section>
  );
}
