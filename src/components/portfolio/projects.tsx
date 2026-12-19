"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { showcase, type ShowcaseProject } from "@/lib/designs";

/* ------------------------------------------------------------------ */
/*  Projects — "VENTURE SHOWCASE". Left sticky box with scroll         */
/*  progress rail + avatar; right column of project cards with         */
/*  real mobile + desktop screenshots, parallax frames and cursor      */
/*  "VISIT PROJECT" circular-text badge.                               */
/* ------------------------------------------------------------------ */

const cardSpring = { stiffness: 260, damping: 15, mass: 1 };

function StarIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4 lg:size-5 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M12 1C12 1 12 8 10 10C8 12 1 12 1 12C1 12 8 12 10 14C12 16 12 23 12 23C12 23 12 16 14 14C16 12 23 12 23 12C23 12 16 12 14 10C12 8 12 1 12 1Z" fill={color} />
    </svg>
  );
}

/* ------------------------- cursor badge ----------------------------------- */

function VisitBadge({
  x,
  y,
  isVisible,
}: {
  x: ReturnType<typeof useMotionValue<number>>;
  y: ReturnType<typeof useMotionValue<number>>;
  isVisible: boolean;
}) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="pointer-events-none fixed z-[80]"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ opacity: { duration: 0.15 }, scale: { duration: 0.15 } }}
        >
          <div className="-translate-x-1/2 -translate-y-1/2">
            <div className="pointer-events-none rounded-full border border-neutral-200/50 dark:border-white/10 bg-white/90 dark:bg-black/80 backdrop-blur-md shadow-xl text-neutral-900 dark:text-white">
              <motion.div
                className="rounded-full font-medium leading-none bg-transparent size-[96px] relative"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2">
                  <svg viewBox="0 0 100 100" overflow="visible" fill="transparent" className="w-full h-full absolute inset-0">
                    <path
                      id="curve-viewdetails"
                      d="M 0 50 L 0 50 A 1 1 0 0 1 100 50 L 100 50 L 100 50 A 1 1 0 0 1 0 50 L 0 50"
                      strokeWidth="none"
                      fill="transparent"
                    />
                    <text className="fill-neutral-900 dark:fill-[rgba(255,255,255,0.95)]">
                      <textPath
                        href="#curve-viewdetails"
                        startOffset="0"
                        dominantBaseline="hanging"
                        style={{ fontSize: "14px", fontWeight: 500, wordSpacing: "4px", letterSpacing: "1.8px" }}
                      >
                        VISIT PROJECT · VISIT PROJECT ·
                      </textPath>
                    </text>
                  </svg>
                </div>
              </motion.div>
              <svg
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-12 rounded-full bg-neutral-100 dark:bg-white/15 p-3 text-neutral-900 dark:text-white shadow-sm"
                aria-hidden="true"
              >
                <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------- mobile screenshot bezel ------------------------ */

function MobileScreenshotCard({
  imageSrc,
  alt,
  gradient,
  delay = 0,
}: {
  imageSrc: string;
  alt: string;
  gradient: string;
  delay?: number;
}) {
  return (
    <motion.div
      className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg"
      style={{ background: gradient, height: "190.41px" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="absolute inset-x-0 top-4 sm:top-5 flex justify-center">
        <div className="relative w-[55%] max-w-[190px]" style={{ padding: "2px" }}>
          <div
            className="absolute inset-0 rounded-[18px] sm:rounded-[22px]"
            style={{
              background:
                "linear-gradient(145deg, #5a5a5a 0%, #2a2a2a 20%, #1a1a1a 40%, #3a3a3a 60%, #4a4a4a 80%, #2a2a2a 100%)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.5), 0 8px 20px rgba(0,0,0,0.4)",
            }}
          />
          <div
            className="absolute left-0 top-[10%] bottom-0 w-[2px] rounded-l-full"
            style={{ background: "linear-gradient(180deg, #666 0%, #999 20%, #777 40%, #aaa 60%, #888 80%, #555 100%)" }}
          />
          <div
            className="absolute right-0 top-[10%] bottom-0 w-[2px] rounded-r-full"
            style={{ background: "linear-gradient(180deg, #555 0%, #888 20%, #666 40%, #999 60%, #777 80%, #666 100%)" }}
          />
          <div
            className="absolute top-0 left-[15%] right-[15%] h-[2px] rounded-t-full"
            style={{ background: "linear-gradient(90deg, #444 0%, #888 30%, #bbb 50%, #888 70%, #444 100%)" }}
          />
          <div
            className="absolute top-[18%] -left-[1.5px] w-[3px] h-[8%] rounded-l-sm"
            style={{ background: "linear-gradient(90deg, #777, #333)" }}
          />
          <div
            className="absolute top-[30%] -left-[1.5px] w-[3px] h-[12%] rounded-l-sm"
            style={{ background: "linear-gradient(90deg, #777, #333)" }}
          />
          <div
            className="absolute top-[25%] -right-[1.5px] w-[3px] h-[15%] rounded-r-sm"
            style={{ background: "linear-gradient(270deg, #777, #333)" }}
          />
          <div
            className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-2.5 sm:h-3 bg-black rounded-full z-20"
            style={{ boxShadow: "inset 0 1px 2px rgba(0,0,0,0.8)" }}
          />
          <div
            className="relative bg-white rounded-[14px] sm:rounded-[18px] overflow-hidden"
            style={{ border: "1px solid rgba(0,0,0,0.8)" }}
          >
            <img
              src={imageSrc}
              alt={alt}
              width={280}
              height={580}
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-cover object-top"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-white/6 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------- project card ----------------------------------- */

function ProjectCard({
  project,
  index,
  onRef,
  onActive,
}: {
  project: ShowcaseProject;
  index: number;
  onRef: (el: HTMLDivElement | null, i: number) => void;
  onActive: (i: number) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const boundsRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    const raf = requestAnimationFrame(check);
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("resize", check);
      cancelAnimationFrame(raf);
    };
  }, []);

  const move = (e: React.MouseEvent, enter = false) => {
    if (isMobile || !boundsRef.current) return;
    const r = boundsRef.current.getBoundingClientRect();
    x.set(Math.max(r.left + 48, Math.min(e.clientX, r.right - 48)));
    y.set(Math.max(r.top + 48, Math.min(e.clientY, r.bottom - 48)));
    if (enter) setHovered(true);
  };

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 0.5"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const fy = useTransform(scrollYProgress, [0, 1], [50, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: fp } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const frameY = useSpring(useTransform(fp, [0, 1], [10, -10]), { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (isMobile) {
      opacity.set(1);
      fy.set(0);
      scale.set(1);
    }
  }, [isMobile, opacity, fy, scale]);

  return (
    <>
      {!isMobile && <VisitBadge x={x} y={y} isVisible={hovered} />}
      <motion.div
        ref={(el) => {
          cardRef.current = el as HTMLDivElement | null;
          onRef(el as HTMLDivElement | null, index);
        }}
        className={`project-card w-full ${isMobile ? "" : "lg:project-card-animate"}`}
        style={isMobile ? undefined : { opacity, y: fy, scale }}
      >
        <div className="flex flex-col w-full lg:max-w-[865px]">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            className="project-frame group relative block w-full lg:max-w-[865px] lg:h-auto lg:min-h-[350px]"
            style={{ background: "transparent" }}
          >
            <div
              ref={boundsRef}
              className="relative w-full h-full"
              onMouseMove={(e) => move(e)}
              onMouseEnter={(e) => {
                move(e, true);
                onActive(index);
              }}
              onMouseLeave={() => setHovered(false)}
            >
              <motion.div style={{ y: frameY }} ref={frameRef}>
                {/* desktop layout: phones + laptop */}
                <div className="hidden sm:grid sm:grid-cols-[minmax(160px,28%)_minmax(0,1fr)] lg:grid-cols-[minmax(200px,262px)_minmax(400px,1fr)] gap-3 sm:gap-4 lg:gap-5 h-full justify-center w-full">
                  <div className="flex flex-col gap-4 lg:gap-[30px]">
                    <MobileScreenshotCard
                      imageSrc={project.mobile1}
                      alt={`${project.name} Mobile View 1`}
                      gradient={project.gradient}
                      delay={0}
                    />
                    <MobileScreenshotCard
                      imageSrc={project.mobile2}
                      alt={`${project.name} Mobile View 2`}
                      gradient={project.gradient}
                      delay={0.15}
                    />
                  </div>
                  <LaptopMock project={project} hovered={hovered} />
                </div>
                {/* mobile layout */}
                <div className="sm:hidden aspect-[16/10]">
                  <LaptopMock project={project} hovered={hovered} />
                </div>
              </motion.div>
            </div>
          </a>
          <CardHeader project={project} />
        </div>
      </motion.div>
    </>
  );
}

/* gradient laptop/monitor frame with real screenshot */
function LaptopMock({
  project,
  hovered,
}: {
  project: ShowcaseProject;
  hovered: boolean;
}) {
  const fitClass =
    project.imageFit === "contain"
      ? "object-contain"
      : project.imageFit === "fill"
        ? "object-fill"
        : "object-cover";

  return (
    <motion.div
      className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg h-full"
      style={{ background: project.gradient }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div className="p-3 sm:p-4 lg:p-5 h-full flex items-center justify-center">
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          <div className="relative w-full aspect-[16/10] bg-[#1a1a1a] rounded-lg sm:rounded-xl shadow-2xl p-[1.5%] sm:p-[1.2%] ring-1 ring-white/10 group transform-gpu transition-transform duration-500 group-hover:scale-[1.01]">
            <div className="relative w-full h-full bg-black rounded-md sm:rounded-lg overflow-hidden ring-1 ring-white/5">
              {/* camera notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[14%] sm:w-[12%] h-[6%] sm:h-[7%] bg-black rounded-b-md sm:rounded-b-lg z-20 flex items-end justify-center pb-1 border-b border-x border-white/10 shadow-sm">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#111] ring-1 ring-white/20 opacity-80 shadow-inner" />
                <div className="absolute right-[25%] top-[50%] w-0.5 h-0.5 rounded-full bg-blue-900/40" />
              </div>
              <div className="relative w-full h-full bg-white">
                <div
                  className="w-full h-full"
                  style={{
                    transform: hovered ? "scale(1.015)" : "scale(1)",
                    transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full ${fitClass} object-top`}
                    draggable={false}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none mix-blend-overlay z-10 opacity-50" />
              </div>
            </div>
            <div className="absolute bottom-[-2px] left-1/2 -translate-x-1/2 w-[20%] h-[3px] bg-[#333] rounded-b-lg opacity-80" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* mobile-only info card under each card */
function CardHeader({ project }: { project: ShowcaseProject }) {
  const colorMap: Record<string, { bg: string; star: string }> = {
    blue: { bg: "bg-blue-600", star: "#2563eb" },
    purple: { bg: "bg-purple-600", star: "#a855f7" },
    green: { bg: "bg-green-600", star: "#16a34a" },
    red: { bg: "bg-red-600", star: "#e11d48" },
    orange: { bg: "bg-orange-600", star: "#ea580c" },
    neutral: { bg: "bg-neutral-500", star: "#71717a" },
  };
  const t = colorMap[project.color] ?? colorMap.red;
  return (
    <div className="mobile-project-info mt-4 sm:mt-5 p-4 sm:p-5 bg-neutral-100 dark:bg-white/5 rounded-xl sm:rounded-2xl border border-black/10 dark:border-white/10 lg:hidden">
      <div className="flex items-center mb-2 sm:mb-3">
        <div aria-hidden="true" className={`mr-2 sm:mr-3 h-1 w-5 sm:w-6 rounded-full ${t.bg}`} />
        <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900 dark:text-white font-outfit">
          {project.name}
        </h3>
      </div>
      <p className="text-neutral-600 dark:text-gray-300 mb-3 sm:mb-4 leading-relaxed font-outfit text-sm sm:text-base">
        {project.description}
      </p>
      <ul className="list-none p-0 mb-4 sm:mb-5">
        {project.features.map((f, i) => (
          <li
            key={i}
            className="flex items-start mb-1.5 sm:mb-2 text-neutral-600 dark:text-gray-300 text-xs sm:text-sm font-outfit"
          >
            <StarIcon color={t.star} />
            <span className="ml-1.5 sm:ml-2 mt-0.5">{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------- details (sticky left) --------------------------- */

function DetailsPanel({ details, isActive }: { details: ShowcaseProject; isActive: boolean }) {
  const starColor: Record<string, string> = {
    blue: "#2563eb",
    purple: "#a855f7",
    green: "#16a34a",
    red: "#e11d48",
    orange: "#ea580c",
    neutral: "#71717a",
  };
  const bg: Record<string, string> = {
    blue: "bg-blue-600",
    purple: "bg-purple-600",
    green: "bg-green-600",
    red: "bg-red-600",
    orange: "bg-orange-600",
    neutral: "bg-neutral-500",
  };
  const c = details.color;

  return (
    <AnimatePresence mode="wait">
      {isActive ? (
        <motion.div
          key={details.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="flex w-full h-auto lg:h-[400px] relative"
          style={{ paddingRight: "20px" }}
        >
          <div aria-hidden="true" className={`my-4 mr-4 rounded-full flex-shrink-0 ${bg[c] ?? bg.red}`} style={{ width: 24, height: 4 }} />
          <div className="flex flex-col items-start w-full">
            <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white font-outfit leading-tight">
              {details.name}
            </h3>
            <p className="my-3 text-sm lg:text-base font-light text-neutral-600 dark:text-gray-300 font-outfit leading-relaxed max-w-prose">
              {details.description}
            </p>
            <ul className="mt-2 lg:mt-4 flex flex-col gap-y-2 text-sm lg:text-base text-neutral-600 dark:text-gray-200/85">
              {details.features.map((f, i) => (
                <motion.li
                  key={i}
                  className="flex items-start text-sm font-outfit"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...cardSpring, delay: i * 0.04 }}
                >
                  <StarIcon color={starColor[c] ?? starColor.red} />
                  <span className="ml-2 leading-tight">{f}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/* ------------------------- section heading --------------------------------- */

function SectionHeading() {
  return (
    <div className="w-full text-center mb-6 sm:mb-8 md:mb-12 relative pt-8 sm:pt-16 md:pt-28 pb-10 sm:pb-16 md:pb-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 sm:w-75 sm:h-75 md:w-100 md:h-100 opacity-20 pointer-events-none">
        <div className="absolute inset-0 rounded-full bg-linear-to-r from-purple-500/30 to-blue-500/30 blur-[60px] animate-pulse" />
      </div>
      <div className="relative flex flex-col items-center px-4">
        <p className="text-xs sm:text-sm uppercase tracking-wider text-neutral-500 dark:text-gray-300 mb-1 sm:mb-2 font-outfit">
          Crafting modern experiences
        </p>
        <div className="flex items-center">
          <h2 className="font-outfit font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-neutral-900 dark:text-white">
            VENTURE
          </h2>
          <h2 className="work-text ml-1.5 sm:ml-2 md:ml-3 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
            SHOWCASE
          </h2>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ main --------------------------------------- */

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const setCardRef = (el: HTMLDivElement | null, i: number) => {
    cardRefs.current[i] = el;
  };

  useEffect(() => {
    const els = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = els.indexOf(entry.target as HTMLDivElement);
            if (idx >= 0) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.18", "end 0.95"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const thumbY = useTransform(scrollYProgress, [0, 1], [0, 560]);
  const fillOpacity = useTransform(scrollYProgress, (v) => (v > 0 ? 1 : 0));

  return (
    <section
      id="work"
      className="w-full min-h-screen flex flex-col justify-start items-center z-20 font-outfit px-4 sm:px-6 lg:px-4 py-12 sm:py-16 lg:pt-16 pb-24 sm:pb-32 lg:pb-[200px]"
      style={{ margin: 0, border: 0, position: "relative" }}
    >
      <SectionHeading />
      <div className="mx-auto flex w-full max-w-[1400px] flex-col lg:max-w-[1400px]">
        <div className="flex w-full flex-col lg:flex-row relative" style={{ gap: "clamp(2rem, 5vw, 4rem)", position: "relative" }}>
          <div id="left-box-container" ref={containerRef} className="hidden lg:block lg:w-[40%] xl:w-[35%] lg:min-w-[340px] relative">
            <div
              id="sticky-box"
              className="z-50 w-full relative flex lg:sticky lg:top-[160px]"
              style={{ height: "auto", minHeight: "560px" }}
            >
              {/* progress rail */}
              <div className="absolute -right-6 top-0 h-[560px] w-8 z-10">
                <div className="relative h-full w-full">
                  <div className="absolute top-0 bottom-0 left-1/2 w-1.5 -translate-x-1/2 rounded-full bg-neutral-200 dark:bg-neutral-800 shadow-[inset_0_2px_1.5px_rgba(165,174,184,0.62)]">
                    <motion.div
                      className="absolute inset-0 w-full origin-top rounded-full bg-gradient-to-t from-orange-600 from-[0%] via-yellow-500 via-[10%] to-transparent"
                      style={{ scaleY, opacity: fillOpacity }}
                    />
                  </div>
                  <motion.div className="absolute top-0 -right-0.5 z-10 flex" style={{ y: thumbY, height: "36px", marginTop: "-18px" }}>
                    <motion.div
                      className="relative flex items-center justify-center h-9 w-9 overflow-hidden rounded-full border-2 border-white dark:border-neutral-900 bg-white dark:bg-neutral-900 shadow-md"
                      whileHover={{ scale: 1.15 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <Sparkles className="h-4 w-4 text-orange-500" aria-hidden="true" />
                    </motion.div>
                  </motion.div>
                </div>
              </div>
              {/* details stack */}
              <div className="flex-1 w-full">
                {showcase.map((details, i) => (
                  <DetailsPanel key={details.id} details={details} isActive={activeIndex === i} />
                ))}
              </div>
            </div>
          </div>

          {/* cards column */}
          <div className="right-container flex flex-col gap-8 sm:gap-10 lg:gap-y-24 w-full lg:flex-1 lg:min-w-0">
            {showcase.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onRef={setCardRef} onActive={setActiveIndex} />
            ))}
          </div>
        </div>

        {/* see more */}
        <div className="w-full flex justify-center items-center py-6 pb-16 sm:py-8 sm:pb-20 lg:py-20 lg:pb-20">
          <a
            className="group flex w-fit items-center justify-center gap-2 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors duration-300 font-outfit"
            href="https://github.com/ksparth12"
            target="_blank"
            rel="noopener noreferrer"
          >
            See more projects
            <div className="size-6 overflow-hidden rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 transition-colors duration-500 group-hover:bg-black/10 dark:group-hover:bg-white/10">
              <div className="flex w-12 -translate-x-1/2 transition-transform duration-500 ease-in-out group-hover:translate-x-0">
                <span className="flex size-6">
                  <ArrowRight className="m-auto size-3.5" />
                </span>
                <span className="flex size-6">
                  <ArrowRight className="m-auto size-3.5" />
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
