"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Word-by-word rise (expo.out, 1.1s, 45ms stagger) used by the Process/FAQ headings. */
export function SplitWords({ text, start = 0 }: { text: string; start?: number }) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  return words.map((word, i) => (
    <span key={i}>
      <span className="inline-block align-top overflow-hidden px-[.08em] pt-[.04em] pb-[.24em] -mx-[.08em] -mt-[.04em] -mb-[.24em]">
        <motion.span
          className="inline-block"
          initial={reduced ? false : { y: "112%", rotate: 4 }}
          whileInView={{ y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: (start + i) * 0.045 }}
        >
          {word}
        </motion.span>
      </span>
      {i < words.length - 1 && " "}
    </span>
  ));
}
