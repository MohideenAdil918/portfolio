"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Shared easing used across the site (matches the original's spring feel). */
export const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * SplitReveal — heading text that rises word-by-word from an overflow mask
 * (the original site's data-split behavior, rebuilt with framer-motion).
 */
export function SplitReveal({
  text,
  className = "",
  delay = 0,
  amount = 0.4,
}: {
  text: string;
  className?: string;
  delay?: number;
  amount?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={`inline-block ${className}`}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        className="inline-block"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.04, delayChildren: delay } },
        }}
      >
        {words.map((w, i) => (
          <span
            key={`${w}-${i}`}
            className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]"
          >
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: "115%", rotate: 2 },
                show: {
                  y: 0,
                  rotate: 0,
                  transition: { duration: 0.6, ease: EASE },
                },
              }}
            >
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Magnetic — cursor-attracted wrapper (the original's data-magnet pills).
 * The child drifts gently toward the pointer and springs back on leave.
 */
export function Magnetic({
  children,
  strength = 0.28,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.25 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.25 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Pop — staggered pop-in (the original's data-pop / data-pop-order).
 */
export function Pop({
  children,
  order = 0,
  className = "",
}: {
  children: ReactNode;
  order?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: order * 0.08, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Hand-drawn star used as a marquee separator (borrowed from parthh.in). */
export function StarGlyph({ className = "", color = "var(--color-coral)" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 1.8 L14.6 9.4 L22.2 12 L14.6 14.6 L12 22.2 L9.4 14.6 L1.8 12 L9.4 9.4 Z"
        fill={color}
      />
    </svg>
  );
}
