/** Colour + font tokens and section shell shared by the Process and FAQ sections, in the site's theme. */
export const refSection =
  "relative bg-[var(--rf-paper)] text-[var(--rf-ink)] font-outfit text-[clamp(1rem,.96rem+.18vw,1.09rem)] leading-[1.65] " +
  // Same rhythm and gutters as the site's other sections (SectionHeading top padding, pb-16/24, 1400px container with px-4/6).
  "pt-8 sm:pt-12 md:pt-16 pb-16 md:pb-24 px-[max(1rem,calc((100%-1352px)/2))] sm:px-[max(1.5rem,calc((100%-1352px)/2))] [interpolate-size:allow-keywords] " +
  // Every font role uses the site's Outfit; accent is the site gradient.
  "[--rf-display:var(--font-outfit)] [--rf-mono:var(--font-outfit)] [--rf-accent:linear-gradient(288deg,#ff8000,#f0c_53%,#04f)] " +
  "[--rf-paper:#fafafa] [--rf-ink:#171717] [--rf-ink-2:#404040] [--rf-muted:#737373] [--rf-line:rgb(23_23_23/.14)] " +
  "dark:[--rf-paper:#000] dark:[--rf-ink:#fff] dark:[--rf-ink-2:#d4d4d4] dark:[--rf-muted:#a3a3a3] dark:[--rf-line:rgb(255_255_255/.18)]";

/** Shared heading look: bold Outfit with the site-gradient accent word. */
export const refHeading =
  "font-outfit font-bold leading-[1.05] tracking-[-0.02em] text-[var(--rf-ink)] text-balance text-[clamp(2.4rem,1.6rem+3.6vw,5rem)] " +
  "[&_em]:not-italic [&_em_span_span_span]:bg-[image:var(--rf-accent)] [&_em_span_span_span]:bg-clip-text [&_em_span_span_span]:text-transparent";
