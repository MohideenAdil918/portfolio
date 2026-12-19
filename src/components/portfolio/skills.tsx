"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { skillset, skillsIntro } from "@/lib/data";
import { asset } from "@/lib/asset";

/* ------------------------------------------------------------------ */
/*  Skills — steel flower image spins 28°→720° with page scroll        */
/*  (spring-smoothed), skill badges wrap beneath with per-icon         */
/*  dark/light variants.                                               */
/* ------------------------------------------------------------------ */

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const raw = useTransform(scrollYProgress, [0, 1], [28, 720]);
  const rotate = useSpring(raw, { stiffness: 50, damping: 20, mass: 0.5 });

  return (
    <section
      ref={ref}
      id="skills"
      className="relative mx-auto -mt-[50px] md:-mt-[150px] lg:-mt-[200px] flex h-full flex-col rounded-3xl py-0 px-4 md:px-10 max-w-[1400px]"
    >
      <div className="relative w-full">
        {/* rotating flower */}
        <div className="flower-container absolute left-1/2 -translate-x-1/2 top-0 z-0 pointer-events-none">
          <motion.div
            className="w-[250px] h-[250px] md:w-[320px] md:h-[320px] lg:w-[420px] lg:h-[420px]"
            style={{ rotate, willChange: "transform", transform: "translateZ(0)" }}
          >
            { }
            <img
              src={asset("/images/skills/steel-flower.webp")}
              draggable={false}
              alt="skills cover rotating image"
              width={420}
              height={420}
              loading="lazy"
              decoding="async"
              className="w-full h-full opacity-65 select-none object-contain invert dark:invert-0 transition-[filter] duration-500"
            />
          </motion.div>
        </div>

        <div className="relative z-10 pt-[150px] md:pt-[210px] lg:pt-[280px]">
          <div
            className="absolute inset-x-0 pointer-events-none transition-colors duration-500"
            style={{ top: "100px", height: "calc(100% - 100px)", background: "var(--skill-flower-overlay)" }}
          />
          <h2
            style={{ textShadow: "var(--skill-text-shadow)" }}
            className="relative z-10 text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-balance text-center mb-6 md:mb-8"
          >
            <p className="mb-2 md:mb-3 text-[10px] md:text-sm font-normal tracking-widest text-neutral-500 dark:text-white/70 uppercase font-outfit">
              {skillsIntro.eyebrow}
            </p>
            <span>
              <span className="font-outfit font-semibold text-neutral-900 dark:text-white">
                {skillsIntro.headingPlain}
              </span>
              <span className="text-colorfull animate-gradient-x font-nyght tracking-wide">
                {skillsIntro.headingAccent}
              </span>
            </span>
          </h2>

          <ul className="relative z-10 mx-auto flex max-w-[400px] sm:max-w-[480px] md:max-w-2xl lg:max-w-4xl flex-wrap justify-center gap-2 sm:gap-2 md:gap-2 lg:gap-4">
            {skillset.map((skill, i) => (
              <li
                key={`${skill.name}-${i}`}
                aria-label={skill.name}
                className="tech-pill transition-transform duration-300 hover:-translate-y-0.5"
              >
                { }
                {skill.iconLight ? (
                  <>
                    <img
                      src={skill.iconLight}
                      alt={skill.name}
                      width={18}
                      height={18}
                      loading="lazy"
                      decoding="async"
                      className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 object-contain dark:hidden"
                    />
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      width={18}
                      height={18}
                      loading="lazy"
                      decoding="async"
                      className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 object-contain hidden dark:block"
                    />
                  </>
                ) : (
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    width={18}
                    height={18}
                    loading="lazy"
                    decoding="async"
                    className={`w-3.5 h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 object-contain ${
                      skill.invertInLight
                        ? "invert dark:invert-0"
                        : skill.invertInDark
                          ? "dark:invert"
                          : ""
                    }`}
                  />
                )}
                <span className="text-sm">{skill.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
