"use client";

import { qualities } from "@/lib/data";

/* ------------------------------------------------------------------ */
/*  Qualities marquee — two overlapping red diagonal ribbons with a    */
/*  masked infinite marquee of uppercase words and sparkle stars.      */
/* ------------------------------------------------------------------ */

export function Star4({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0c.9 6.9 3.4 10.2 12 12-8.6 1.8-11.1 5.1-12 12-.9-6.9-3.4-10.2-12-12C8.6 10.2 11.1 6.9 12 0Z" />
    </svg>
  );
}

function MarqueeContent() {
  return (
    <>
      {qualities.map((q) => (
        <div key={q} className="inline-flex items-center gap-2 lg:gap-4">
          <span className="text-sm leading-6 font-semibold tracking-[0.2em] text-gray-50 uppercase md:text-lg lg:text-xl font-outfit whitespace-nowrap">
            {q}
          </span>
          <Star4 className="w-5 lg:w-7 shrink-0 text-gray-50" />
        </div>
      ))}
    </>
  );
}

export function WordMarquee() {
  return (
    <section aria-hidden="true" className="relative w-full z-30 my-20 py-10 overflow-x-clip">
      {/* back ribbon */}
      <div className="z-0 translate-y-10 rotate-6 bg-gradient-to-r from-red-600 to-red-700 py-4 opacity-60 md:rotate-3 lg:translate-y-16 lg:py-8" />
      {/* front ribbon */}
      <div className="z-10 -mx-1 flex -rotate-3 items-center justify-center overflow-x-clip bg-gradient-to-r from-red-600 to-red-700 py-1.5 lg:py-3">
        <div
          className="group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)] flex-row [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [--duration:30s]"
        >
          <div className="marquee-row">
            <MarqueeContent />
          </div>
          <div className="marquee-row" aria-hidden="true">
            <MarqueeContent />
          </div>
        </div>
      </div>
    </section>
  );
}
