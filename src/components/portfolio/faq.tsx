"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { refHeading, refSection } from "@/lib/ref-fonts";
import { SplitWords } from "./ref-split";
import { useContent } from "./lang-provider";

const DETAILS =
  "group border-b border-[var(--rf-line)] " +
  "[&::details-content]:[block-size:0] [&::details-content]:overflow-hidden [&::details-content]:transition-[block-size,content-visibility] " +
  "[&::details-content]:duration-[450ms] [&::details-content]:ease-[cubic-bezier(.16,1,.3,1)] [&::details-content]:[transition-behavior:allow-discrete] " +
  "motion-reduce:[&::details-content]:transition-none open:[&::details-content]:[block-size:auto]";

export function Faq() {
  const { faqIntro, faqs } = useContent();
  const reduced = useReducedMotion();
  return (
    <section id="faq" className={`cv-auto ${refSection} grid gap-12 min-[960px]:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] min-[960px]:gap-20`}>
      <div className="grid content-start justify-items-start gap-5 min-[960px]:sticky min-[960px]:top-[116px] min-[960px]:self-start">
        <h2 className={`${refHeading} max-w-[10ch]`}>
          <SplitWords text={faqIntro.headingPlain} />
          {" "}
          <em>
            <SplitWords text={faqIntro.headingAccent} start={1} />
          </em>
          <SplitWords text="." start={2} />
        </h2>
        <p className="max-w-[32ch] text-pretty text-[var(--rf-ink-2)]">{faqIntro.subtitle}</p>
        <a href={faqIntro.link.href} className="group/link inline-flex items-center gap-2 text-[.98rem] font-bold text-inherit no-underline">
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1.5px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover/link:bg-[length:0_1.5px]">
            {faqIntro.link.label}
          </span>
          <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-[18px] transition-[rotate] duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover/link:rotate-45 rtl:-scale-x-100" />
        </a>
      </div>
      <div className="border-t border-[var(--rf-line)]">
        {faqs.map((f, i) => (
          <motion.details
            key={f.question}
            initial={reduced ? false : { y: 48, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1], delay: i * 0.09 }}
            className={DETAILS}
          >
            <summary className="group/s grid cursor-pointer list-none grid-cols-[40px_1fr_40px] items-center gap-3 py-[22px] [&::-webkit-details-marker]:hidden">
              <span className="font-[family-name:var(--rf-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[.06em] text-[var(--rf-muted)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-[family-name:var(--rf-display)] text-[clamp(1.12rem,1rem+.5vw,1.4rem)] font-semibold leading-[1.25] tracking-[-0.02em]">
                {f.question}
              </span>
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-full border border-[var(--rf-line)] [transition:background-color_.3s,color_.3s,rotate_.45s_cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none group-hover/s:bg-[var(--rf-ink)] group-hover/s:text-[var(--rf-paper)] group-open:!rotate-45 group-open:!border-transparent group-open:!bg-[image:var(--rf-accent)] group-open:!text-white"
              >
                <Plus className="size-[18px]" strokeWidth={2} />
              </span>
            </summary>
            <div className="max-w-[62ch] px-[52px] pb-[26px] text-[var(--rf-ink-2)]">
              <p className="text-pretty">{f.answer}</p>
            </div>
          </motion.details>
        ))}
      </div>
    </section>
  );
}
