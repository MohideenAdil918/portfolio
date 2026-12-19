"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Github, Linkedin, ArrowUpRight, Twitter, MousePointer2 } from "lucide-react";
import { philosophyItems, globeLocations, profile, socials } from "@/lib/data";
import { asset } from "@/lib/utils";
import { GlassPin } from "./glass-icons";
import { FlagIndia, FlagUAE } from "./flags";

const ResendCube = dynamic(
  () => import("./resend-cube").then((m) => m.ResendCube),
  { ssr: false },
);

const CobeGlobe = dynamic(
  () => import("./globe").then((m) => m.CobeGlobe),
  { ssr: false },
);

/* ------------------------------------------------------------------ */
/*  Bento — 6 absolutely-positioned cells on desktop (identity cube,   */
/*  philosophy pills, contact + confetti, live clock, cobe globe,      */
/*  founder phones with parallax), stacked cards on mobile.            */
/* ------------------------------------------------------------------ */

const cellBorder =
  "absolute inset-0 border border-black/10 dark:border-white/10 rounded-[24px] bg-white/5 dark:bg-transparent pointer-events-none transition-colors duration-500 group-hover:border-black/20 dark:group-hover:border-white/20 shadow-[inset_0_0_80px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_80px_rgba(255,255,255,0.08)]";

/* --------------------------- identity cell -------------------------------- */

function IdentityCell() {
  const [time, setTime] = useState("");
  const [showCube, setShowCube] = useState(false);
  const cubeHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const formatTime = () =>
      new Date().toLocaleTimeString("en-US", {
        hour12: true,
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Dubai",
      });
    const rafId = requestAnimationFrame(() => setTime(formatTime()));
    let intervalId: number | undefined;
    const msToNextMinute = (60 - new Date().getSeconds()) * 1000 - new Date().getMilliseconds();
    const timeoutId = window.setTimeout(() => {
      setTime(formatTime());
      intervalId = window.setInterval(() => setTime(formatTime()), 60_000);
    }, Math.max(250, msToNextMinute));
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    const el = cubeHostRef.current;
    if (!el) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    let intersecting = false;
    const sync = () => {
      if (intersecting && mq.matches) setShowCube(true);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        intersecting = e.isIntersecting;
        sync();
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  const identitySocials = [
    {
      label: "LinkedIn",
      Icon: Linkedin,
      href: socials.find((s) => s.label === "LinkedIn")?.href ?? "https://linkedin.com/in/ksparth128",
      color: "#0A66C2",
      rotate: [0, -5, 5, 0],
    },
    {
      label: "GitHub",
      Icon: Github,
      href: socials.find((s) => s.label === "GitHub")?.href ?? "https://github.com/ksparth12",
      color: "rgb(34 197 94)",
      rotate: [0, -10, 10, 0],
    },
    {
      label: "X",
      Icon: Twitter,
      href: socials.find((s) => s.label === "X")?.href ?? "https://x.com/ksparth12",
      color: "#1DA1F2",
      rotate: [0, 5, -5, 0],
      y: [-2, 0],
    },
  ];

  return (
    <div ref={cubeHostRef} className="group relative w-full min-h-[340px] h-auto lg:absolute lg:left-[2.67%] lg:top-[3.56%] lg:w-[21.83%] lg:h-[44%] flex flex-col p-6 sm:p-8 overflow-hidden">
      {/* mobile backdrop (original uses the cube photo) */}
      <div className="lg:hidden absolute inset-0 rounded-[24px] overflow-hidden pointer-events-none" aria-hidden="true">
        <img
          src={asset("/images/mobile_cube.webp")}
          alt=""
          width={720}
          height={720}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/15 to-black/35" />
      </div>
      <div className={cellBorder} />

      <div className="relative z-10 flex flex-col gap-1 mb-3">
        <h1 className="font-outfit text-3xl lg:text-3xl xl:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight leading-none">
          {profile.firstName}{" "}
          <span className="text-neutral-400 dark:text-white/40 font-nyght italic font-normal">
            {profile.lastName}
          </span>
        </h1>
        <div className="flex items-center gap-2 mt-2 text-neutral-500 dark:text-white/40">
          <GlassPin size={12} uniqueId="identity-location-" />
          <span className="font-outfit text-[10px] xl:text-xs uppercase tracking-wider font-medium min-h-[16px] whitespace-nowrap">
            {profile.locationShort}{time ? ` • ${time}` : ""}
          </span>
        </div>
      </div>

      {/* 3D metallic cube (desktop only, lazy-mounted near viewport) */}
      <div className="hidden lg:flex relative z-10 flex-1 items-center justify-center py-2 min-h-[260px]">
        {showCube && <ResendCube />}
      </div>

      {/* socials */}
      <div className="relative z-10 flex justify-center gap-3 pt-3 mt-auto border-t border-black/5 dark:border-white/5">
        {identitySocials.map(({ label, Icon, href, color, rotate, y }) => (
          <motion.a
            key={label}
            href={href}
            rel="noopener noreferrer"
            target="_blank"
            className="text-black dark:text-neutral-300 transition-colors"
            whileHover={{
              scale: 1.2,
              color,
              rotate,
              ...(y ? { y } : {}),
              transition: { duration: 0.3 },
            }}
            whileTap={{ scale: 0.9 }}
            aria-label={label}
          >
            <Icon size={20} strokeWidth={1.5} />
          </motion.a>
        ))}
      </div>
    </div>
  );
}

/* -------------------------- philosophy cell ------------------------------- */

function PhilosophyCell() {
  const [hover, setHover] = useState(false);
  const [index, setIndex] = useState(0);
  const item = philosophyItems[index] ?? philosophyItems[0];

  const palette = [
    { hoverBg: "bg-purple-600", activeText: "text-purple-600 dark:text-purple-400" },
    { hoverBg: "bg-blue-600", activeText: "text-blue-600 dark:text-blue-400" },
    { hoverBg: "bg-green-600", activeText: "text-green-600 dark:text-green-400" },
    { hoverBg: "bg-orange-600", activeText: "text-orange-600 dark:text-orange-400" },
  ];

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative w-full h-auto min-h-[340px] lg:absolute lg:left-[26.83%] lg:top-[3.56%] lg:w-[46.33%] lg:h-[44%] isolate rounded-[24px] overflow-hidden group flex flex-col justify-between"
    >
      <div className={cellBorder} />
      <div className="hidden lg:block absolute left-[20.68%] top-[64.39%] w-[58.63%] h-[82.32%] rounded-full bg-neutral-50 dark:bg-black border border-black/10 dark:border-white/10" />

      <div className="relative z-20 w-full h-full p-6 lg:px-8 lg:pt-8 flex flex-col lg:flex-row">
        <div className="flex-1 flex flex-col justify-start pt-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center justify-center size-8 rounded-full border border-black/10 dark:border-white/10 bg-white/50 dark:bg-transparent">
              <MousePointer2 size={12} className="text-neutral-600 dark:text-white/70" />
            </div>
            <div className="flex flex-col">
              <span className="hidden lg:block text-[10px] tracking-[0.2em] uppercase text-neutral-500 dark:text-white/50 font-outfit">
                Detail-driven UI
              </span>
              <span className="lg:hidden text-[10px] tracking-[0.2em] uppercase text-neutral-500 dark:text-white/50 font-outfit">
                UI Philosophy
              </span>
            </div>
          </div>
          <motion.h2
            initial={false}
            animate={{ letterSpacing: hover ? "-0.02em" : "-0.01em" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="text-neutral-900 dark:text-white font-outfit text-2xl lg:text-3xl xl:text-4xl font-bold leading-[1.1] tracking-tight mb-3"
          >
            Interfaces
            <br />
            <span className="font-nyght italic font-light text-neutral-500 dark:text-white/40">
              you can feel.
            </span>
          </motion.h2>
          <AnimatePresence mode="wait">
            <motion.p
              key={hover ? "hover" : "idle"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="text-sm lg:text-xs text-neutral-500 dark:text-white/55 max-w-[32ch] lg:max-w-[28ch] leading-relaxed mb-6 lg:mb-0"
            >
              {hover
                ? "I strive to create digital experiences that feel organic and human, where every pixel has a purpose."
                : "I sweat spacing, timing, and feedback — the tiny stuff."}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="flex-none lg:flex-1 flex flex-col items-start lg:items-end pt-2 pr-0 lg:pr-4">
          <motion.div
            initial={false}
            animate={{ opacity: hover ? 1 : 0.6 }}
            className="hidden sm:flex flex-col items-end gap-2 mb-6 self-end"
          >
            <div className="flex items-center gap-2 text-neutral-500 dark:text-white/45">
              <span className="text-[10px] uppercase tracking-[0.2em] font-outfit">Philosophy</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-neutral-500 dark:text-white/35">
                <path d="M12 0L14.595 9.405L24 12L14.595 14.595L12 24L9.405 14.595L0 12L9.405 9.405L12 0Z" />
              </svg>
            </div>
          </motion.div>

          <div className="flex flex-col items-start lg:items-end gap-2 mb-4 w-full lg:w-auto">
            <div className="relative flex flex-wrap lg:flex-nowrap justify-start lg:justify-end gap-2 lg:gap-1.5 w-full">
              {philosophyItems.map((p, i) => {
                const active = i === index;
                const s = palette[i % palette.length];
                return (
                  <motion.button
                    key={p.label}
                    type="button"
                    onClick={() => setIndex(i)}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0, scale: 0.98 }}
                    className={`group/btn relative rounded-full border px-3 lg:px-2.5 py-1.5 lg:py-1 text-xs lg:text-[10px] font-outfit tracking-wide overflow-hidden transition-all duration-300 whitespace-nowrap ${
                      active
                        ? `border-neutral-200 dark:border-white/25 ${s.activeText}`
                        : "border-black/10 dark:border-white/10 text-neutral-500 dark:text-white/60"
                    }`}
                  >
                    <div
                      className={`absolute inset-0 ${s.hoverBg} translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.85,0,0.15,1)]`}
                    />
                    <span className="relative z-10 group-hover/btn:text-white transition-colors duration-300">
                      {p.label}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="mission-active-pill"
                        className="absolute inset-0 rounded-full bg-white/5"
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="text-left lg:text-right w-full lg:max-w-[200px]"
            >
              <div className="text-neutral-900 dark:text-white font-outfit text-sm font-semibold tracking-tight mb-1">
                {item.title}
              </div>
              <div className="text-xs lg:text-[11px] text-neutral-500 dark:text-white/50 leading-relaxed">
                {item.description}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* --------------------------- contact cell --------------------------------- */

function ContactCell() {
  const [hover, setHover] = useState(false); // orbit hover
  const [copied, setCopied] = useState(false);
  const [emailHover, setEmailHover] = useState(false);
  const email = profile.email;

  const copy = async (e: React.MouseEvent) => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    try {
      const { default: confetti } = await import("canvas-confetti");
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { x, y },
        colors: ["#ffffff", "#16a34a"],
        shapes: ["square"],
        scalar: 0.5,
      });
    } catch {}
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative w-full min-h-[340px] h-auto lg:absolute lg:left-[75.50%] lg:top-[3.56%] lg:w-[21.83%] lg:h-[44%] border border-black/10 dark:border-white/20 rounded-[24px] bg-white/5 dark:bg-transparent backdrop-blur-md flex flex-col justify-between p-6 sm:p-8 overflow-hidden transition-all duration-500 hover:border-black/20 dark:hover:border-white/50 group shadow-[inset_0_0_80px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_80px_rgba(255,255,255,0.08)]"
    >
      {/* orbit icon + availability badge */}
      <div className="relative z-10 flex justify-between items-start">
        <div className="w-12 h-12">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="19" className="stroke-neutral-300 dark:stroke-white" strokeOpacity="0.1" strokeWidth="1" />
            <motion.path
              d="M10 20C10 14.4772 14.4772 10 20 10C25.5228 10 30 14.4772 30 20"
              className="stroke-neutral-900 dark:stroke-white"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0.3, opacity: 0.4 }}
              animate={{ pathLength: hover ? 1 : 0.3, opacity: hover ? 1 : 0.4 }}
            />
            <motion.path
              d="M30 20C30 25.5228 25.5228 30 20 30C14.4772 30 10 25.5228 10 20"
              className="stroke-neutral-900 dark:stroke-white"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0.3, opacity: 0.1 }}
              animate={{ pathLength: hover ? 1 : 0.3, opacity: hover ? 0.3 : 0.1 }}
            />
            <circle cx="20" cy="20" r="3" className="fill-neutral-900 dark:fill-white" />
          </svg>
        </div>
        <a
          href={`mailto:${email}`}
          className="group/badge flex w-fit items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900/50 px-3 py-1.5 font-semibold text-neutral-600 dark:text-neutral-300 text-xs transition-all hover:bg-neutral-200 dark:hover:bg-neutral-900 font-outfit"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-green-500" />
          </span>
          {profile.availability}
        </a>
      </div>

      {/* headline + email */}
      <div className="relative z-10 -mt-4 flex flex-col gap-4">
        <h3 className="text-2xl font-black text-neutral-900 dark:text-white uppercase tracking-tighter leading-[1.1]">
          Let&apos;s build something
          <br />
          <span className="font-nyght italic font-light text-neutral-400 dark:text-white/40 lowercase tracking-normal leading-none">
            that actually works.
          </span>
        </h3>

        <div
          onClick={copy}
          onMouseEnter={() => setEmailHover(true)}
          onMouseLeave={() => setEmailHover(false)}
          className="cursor-pointer group/email inline-block w-full border-t border-black/10 dark:border-white/10 pt-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="overflow-visible">
                <motion.path
                  d="M16 8 L23 12 L23 20 L16 24 L9 20 L9 12 Z"
                  className="stroke-neutral-900 dark:stroke-white"
                  strokeWidth={emailHover ? 2 : 1.5}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ rotate: 0, opacity: 0.4 }}
                  animate={{
                    rotate: emailHover ? 360 : 0,
                    opacity: emailHover ? 1 : 0.4,
                  }}
                  transition={{
                    rotate: { duration: 3, repeat: emailHover ? Infinity : 0, ease: "linear" },
                    opacity: { duration: 0.3 },
                    strokeWidth: { duration: 0.3 },
                  }}
                  style={{ transformOrigin: "16px 16px" }}
                />
                <motion.circle
                  cx="16"
                  cy="16"
                  r="3"
                  className="fill-neutral-400 dark:fill-white/60"
                  initial={{ fill: "rgba(255,255,255,0.6)", scale: 1 }}
                  animate={{
                    fill: emailHover
                      ? ["rgba(59,130,246,1)", "rgba(139,92,246,1)", "rgba(236,72,153,1)", "rgba(59,130,246,1)"]
                      : "rgba(255,255,255,0.6)",
                    scale: emailHover ? [1, 1.3, 1] : 1,
                  }}
                  transition={{
                    fill: { duration: 2, repeat: emailHover ? Infinity : 0, ease: "linear" },
                    scale: { duration: 0.8, repeat: emailHover ? Infinity : 0 },
                  }}
                  style={{ transformOrigin: "16px 16px" }}
                />
              </svg>
            </div>
            <div className="relative py-2 flex-1">
              <p
                className={`tracking-tight flex overflow-hidden font-cabinet font-bold ${
                  email.length > 16 ? "text-[19px] sm:text-[22px]" : "text-[25px]"
                } text-neutral-900 dark:text-white`}
              >
                {email.split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    animate={{ y: emailHover ? [-2, 2, -2] : 0, scale: emailHover ? [1, 1.05, 1] : 1 }}
                    transition={{ delay: i * 0.03, duration: 0.5, ease: "easeInOut" }}
                    className="inline-block"
                  >
                    {ch}
                  </motion.span>
                ))}
              </p>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: emailHover ? 1 : 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute bottom-0 left-0 w-[75%] h-[3px] rounded-full origin-left bg-gradient-animated"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: emailHover ? 0.3 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-xl pointer-events-none"
              />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3 ml-[44px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={copied ? "copied" : "default"}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className={`text-[9px] uppercase tracking-[0.5em] font-medium min-h-[1em] ${
                  copied ? "text-green-600" : "text-neutral-400 dark:text-white/30"
                }`}
              >
                {copied ? "✓ Copied to clipboard" : "Tap to copy email"}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* phone + whatsapp */}
      <div className="relative z-10 flex flex-col gap-1.5 font-outfit text-xs">
        {profile.phones.map((p) => (
          <div key={p.number} className="flex items-center justify-between gap-2 text-neutral-600 dark:text-neutral-300">
            <a href={`tel:${p.number}`} className="hover:text-neutral-900 dark:hover:text-white transition-colors">
              <span className="text-neutral-400 dark:text-white/40 uppercase tracking-widest text-[9px] mr-2">{p.country}</span>
              {p.display}
            </a>
            <a
              href={`https://wa.me/${p.number.slice(1)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-semibold uppercase tracking-wider text-green-600 hover:text-green-500"
            >
              WhatsApp
            </a>
          </div>
        ))}
      </div>

      {/* connect button with 3D press */}
      <div className="relative z-10 flex justify-center lg:block">
        <button
          onClick={() => window.open(`mailto:${email}`)}
          className="group/btn relative w-fit px-6 lg:px-0 lg:w-full h-10 lg:h-12 rounded-[10px] bg-neutral-900 dark:bg-white shadow-[0_4px_0_0_rgba(0,0,0,0.25)] dark:shadow-[0_4px_0_0_#6b6b6b] hover:shadow-[0_2px_0_0_rgba(0,0,0,0.25)] dark:hover:shadow-[0_2px_0_0_#6b6b6b] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px] transition-all duration-100 ease-out flex items-center justify-center gap-2 cursor-pointer select-none"
        >
          <span className="text-[9px] lg:text-[11px] font-black uppercase tracking-[0.15em] text-white dark:text-neutral-900">
            Connect Now
          </span>
          <ArrowUpRight size={12} className="text-white dark:text-neutral-900 lg:w-3.5 lg:h-3.5" />
        </button>
      </div>
    </div>
  );
}

/* ---------------------------- clock cell ---------------------------------- */

function ClockCell() {
  const clockRef = useRef<HTMLDivElement>(null);
  const hourRef = useRef<HTMLDivElement>(null);
  const minuteRef = useRef<HTMLDivElement>(null);
  const secondRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = clockRef.current;
    let rafId = 0;
    let inView = false;

    const tick = () => {
      const d = new Date();
      const ms = d.getMilliseconds();
      const s = d.getSeconds() + ms / 1000;
      const m = d.getMinutes() + s / 60;
      const h = d.getHours() + m / 60;
      if (hourRef.current) hourRef.current.style.transform = `rotate(${(h % 12) * 30}deg)`;
      if (minuteRef.current) minuteRef.current.style.transform = `rotate(${m * 6}deg)`;
      if (secondRef.current) secondRef.current.style.transform = `rotate(${s * 6}deg)`;
      if (inView && document.visibilityState === "visible") {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const syncRun = () => {
      if (inView && document.visibilityState === "visible") {
        if (!rafId) rafId = requestAnimationFrame(tick);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        syncRun();
      },
      { rootMargin: "100px" },
    );
    if (el) io.observe(el);
    document.addEventListener("visibilitychange", syncRun);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener("visibilitychange", syncRun);
    };
  }, []);

  const handImage = (
    src: string,
    alt: string,
    sizes = "(max-width: 768px) 100vw, 33vw",
  ) => (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      loading="lazy"
      className="object-contain"
      sizes={sizes}
    />
  );

  return (
    <div ref={clockRef} className="relative w-[clamp(180px,45vw,200px)] h-[clamp(180px,45vw,200px)] -my-[95px] mx-auto lg:m-0 lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-[22.5%] lg:h-[30%] rounded-full border border-black/10 dark:border-white/20 flex items-center justify-center z-[70] transition-transform duration-300 hover:scale-[1.02] bg-neutral-50 dark:bg-black">
      <div className="relative w-full h-full">
        {/* dial + hands — the same four photorealistic layers as the original */}
        {handImage(asset("/images/clock/clockDial.webp"), "Clock dial", "(max-width: 768px) 100vw, 33vw")}
        <div ref={hourRef} className="absolute inset-0" style={{ willChange: "transform" }}>
          {handImage(asset("/images/clock/hourHand.png"), "Hour hand")}
        </div>
        <div ref={minuteRef} className="absolute inset-0" style={{ willChange: "transform" }}>
          {handImage(asset("/images/clock/minuteHand.png"), "Minute hand")}
        </div>
        <div ref={secondRef} className="absolute inset-0" style={{ willChange: "transform" }}>
          {handImage(asset("/images/clock/secondHand.png"), "Second hand")}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- globe cell --------------------------------- */

function GlobeCell() {
  const [activeLocation, setActiveLocation] = useState("uae");
  const [showGlobe, setShowGlobe] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShowGlobe(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const current = globeLocations.find((l) => l.key === activeLocation) ?? globeLocations[0];

  const flagFor = (key: string) => {
    const cls = "relative z-10 w-6 h-[18px] rounded-[4px] object-cover shrink-0";
    if (key === "india") return <FlagIndia className={cls} />;
    return <FlagUAE className={cls} />;
  };

  return (
    <div ref={hostRef} className="relative w-full min-h-[340px] h-auto lg:absolute lg:left-[2.67%] lg:top-[50.67%] lg:w-[46.17%] lg:h-[45.78%] isolate rounded-[24px] overflow-hidden bg-neutral-100 dark:bg-black">
      <div className="absolute inset-0 border border-black/10 dark:border-white/20 rounded-[24px] z-30 pointer-events-none shadow-[inset_0_0_80px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_80px_rgba(255,255,255,0.08)]" />
      <div className="hidden lg:block absolute right-[-31.95%] top-[-41.26%] w-[58.84%] h-[79.13%] rounded-full bg-neutral-50 dark:bg-black border border-black/10 dark:border-white/20 z-40" />

      <div className="absolute -left-[20%] -bottom-[25%] w-[80%] aspect-square z-10">
        {showGlobe && <CobeGlobe activeLocation={activeLocation} />}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgb(245,245,245)_70%)] dark:bg-[radial-gradient(circle_at_center,transparent_40%,black_70%)] z-20 pointer-events-none" />
      </div>

      <div className="absolute top-6 left-6 z-50">
        <span className="hidden lg:block text-xs text-neutral-500 dark:text-white/40 tracking-widest uppercase mb-2 font-medium">
          Available Globally
        </span>
        <h3 className="lg:hidden text-neutral-900 dark:text-white text-xl font-semibold leading-tight">
          Global
          <br />
          Sync
        </h3>
        <h3 className="hidden lg:block text-neutral-900 dark:text-white text-xl font-semibold leading-tight max-w-[60%] lg:max-w-none">
          Adaptable across
          <br />
          time zones
        </h3>
      </div>

      <div className="absolute right-6 top-[56%] -translate-y-1/2 z-50 flex flex-col gap-2.5">
        {globeLocations.map((loc) => {
          const active = activeLocation === loc.key;
          return (
            <button
              key={loc.key}
              onClick={() => setActiveLocation(loc.key)}
              className={`group/btn relative isolate text-sm rounded-full flex items-center gap-1.5 px-4 py-2.5 overflow-hidden border ring-1 transition-all duration-300 ${
                active
                  ? "scale-[1.03] bg-white text-black border-white/90 ring-black/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(0,0,0,0.12),0_10px_22px_rgba(0,0,0,0.18)]"
                  : "bg-[#111111] text-white/65 border-white/[0.11] ring-black/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.11),inset_0_-1px_0_rgba(0,0,0,0.78),inset_0_0_0_1px_rgba(255,255,255,0.025),0_10px_26px_rgba(0,0,0,0.32)] hover:bg-[#151515] hover:text-white hover:border-white/[0.18]"
              }`}
            >
              <span className="pointer-events-none absolute inset-0 z-[1] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.045),transparent_54%)] opacity-100" />
              <span className="relative z-10 transition-colors duration-300">{loc.label}</span>
              {flagFor(loc.key)}
            </button>
          );
        })}
      </div>

      <div className="absolute bottom-6 right-6 z-50 flex flex-col gap-1 items-end">
        <div className="flex items-center gap-2 text-neutral-500 dark:text-white/40">
          <GlassPin size={20} uniqueId="systems-location-" />
          <span className="text-sm uppercase tracking-wider">Remote</span>
        </div>
        <span className="text-neutral-900 dark:text-white text-base font-medium">{current.label}</span>
      </div>

      <div className="absolute -left-1/4 -bottom-1/4 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none z-0" />
    </div>
  );
}

/* ---------------------------- founder cell -------------------------------- */

function FounderPhoneFrame({
  src,
  alt,
  compact = false,
}: {
  src: string;
  alt: string;
  compact?: boolean;
}) {
  const outerRadius = compact ? "rounded-[14px]" : "rounded-[28px]";
  const innerRadius = compact ? "rounded-[12px]" : "rounded-[24px]";
  const pad = compact ? "2px" : "3px";
  const sideW = compact ? "w-[2px]" : "w-[3px]";
  const btnW = compact ? "w-[2px]" : "w-[4px]";
  const leftOff = compact ? "-left-[1px]" : "-left-[2px]";
  const rightOff = compact ? "-right-[1px]" : "-right-[2px]";
  const notchTop = compact ? "top-[5px]" : "top-[10px]";
  const notchH = compact ? "h-[8px]" : "h-[14px]";
  const notchW = compact ? "w-[25%]" : "w-[30%]";

  return (
    <div className="relative h-full w-full" style={{ padding: pad }}>
      <div
        className={`absolute inset-0 ${outerRadius}`}
        style={{
          background:
            "linear-gradient(145deg, #5a5a5a 0%, #2a2a2a 20%, #1a1a1a 40%, #3a3a3a 60%, #4a4a4a 80%, #2a2a2a 100%)",
          boxShadow: compact
            ? "inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.5), 0 8px 20px rgba(0,0,0,0.4)"
            : "inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.5), 0 20px 50px rgba(0,0,0,0.5)",
        }}
      />
      <div
        className={`absolute left-0 top-[10%] bottom-0 ${sideW} rounded-l-full`}
        style={{ background: "linear-gradient(180deg, #666 0%, #999 20%, #777 40%, #aaa 60%, #888 80%, #555 100%)" }}
      />
      <div
        className={`absolute right-0 top-[10%] bottom-0 ${sideW} rounded-r-full`}
        style={{ background: "linear-gradient(180deg, #555 0%, #888 20%, #666 40%, #999 60%, #777 80%, #666 100%)" }}
      />
      <div
        className={`absolute top-[18%] ${leftOff} ${btnW} h-[8%] rounded-l-sm`}
        style={{ background: "linear-gradient(90deg, #777, #333)" }}
      />
      <div
        className={`absolute top-[30%] ${leftOff} ${btnW} h-[12%] rounded-l-sm`}
        style={{ background: "linear-gradient(90deg, #777, #333)" }}
      />
      <div
        className={`absolute top-[25%] ${rightOff} ${btnW} h-[15%] rounded-r-sm`}
        style={{ background: "linear-gradient(270deg, #777, #333)" }}
      />
      <div
        className={`relative h-full w-full bg-black ${innerRadius} overflow-hidden`}
        style={{ border: "1px solid rgba(0,0,0,0.8)" }}
      >
        <div
          className={`absolute ${notchTop} left-1/2 -translate-x-1/2 ${notchW} ${notchH} bg-black rounded-full z-20`}
          style={{ boxShadow: "inset 0 1px 2px rgba(0,0,0,0.8)" }}
        />
        <img src={src} alt={alt} width={260} height={560} loading="lazy" decoding="async" className="w-full h-full object-cover object-top" draggable={false} />
        <div className="absolute inset-0 bg-gradient-to-br from-white/6 via-transparent to-transparent pointer-events-none" />
      </div>
    </div>
  );
}

function FounderCell() {
  const ref = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    const raf = requestAnimationFrame(check);
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("resize", check);
      cancelAnimationFrame(raf);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const spring = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const rawOuter = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [100, -100]);
  const rawRotateL = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [-15, -5]);
  const rawRotateR = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [15, 5]);
  const rawCenter = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [50, -150]);
  const yOuter = useSpring(rawOuter, spring);
  const rotateL = useSpring(rawRotateL, spring);
  const rotateR = useSpring(rawRotateR, spring);
  const yCenter = useSpring(rawCenter, spring);

  return (
    <div
      ref={ref}
      className="relative w-full min-h-[340px] h-auto lg:absolute lg:right-[2.67%] lg:top-[50.67%] lg:w-[46.17%] lg:h-[45.78%] isolate rounded-[24px] overflow-hidden group cursor-pointer"
    >
      <div className="absolute inset-0 border border-black/10 dark:border-white/10 rounded-[24px] bg-neutral-100 dark:bg-black pointer-events-none shadow-[inset_0_0_80px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_80px_rgba(255,255,255,0.08)]" />
      <div className="hidden lg:block absolute left-[-31.95%] top-[-41.26%] w-[58.84%] h-[79.13%] rounded-full bg-neutral-50 dark:bg-black border border-black/10 dark:border-white/20 z-[60]" />

      <div className="relative z-20 w-full h-full">
        <div className="absolute top-6 right-6 text-right z-50">
          <motion.h3
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-neutral-900 dark:text-white text-3xl font-bold tracking-tighter relative"
          >
            Founder of{" "}
            <span className="relative inline-block">
              <span
                className="font-nyght italic"
                style={{
                  background: "linear-gradient(288deg, #ff8000, #f0c 53.2394%, #04f)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundSize: "200% 200%",
                  animation: "gradient-x 6s infinite",
                }}
              >
                Rune
              </span>
              <motion.span
                initial={{ width: 0, opacity: 0 }}
                whileInView={{ width: "100%", opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.45, ease: "easeOut" }}
                className="absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-neutral-300 via-neutral-200 to-transparent dark:from-white/60 dark:via-white/30 dark:to-transparent"
              />
            </span>
          </motion.h3>
          <motion.p
            className="text-neutral-500 dark:text-white/40 text-sm mt-2 font-nyght tracking-wide italic"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <motion.span animate={{ opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 2, repeat: Infinity }}>
              &lt;
            </motion.span>{" "}
            Crafting Digital Experiences{" "}
            <motion.span animate={{ opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 2, repeat: Infinity }}>
              /&gt;
            </motion.span>
          </motion.p>
        </div>

        {/* desktop parallax phones */}
        <div className="hidden lg:flex absolute right-0 bottom-[-10%] w-full h-full items-end justify-center pointer-events-none px-6">
          <motion.div
            style={{ y: yOuter, rotate: rotateL }}
            className="w-[26%] aspect-[9/19] -mr-12 mb-8 z-10 origin-bottom-right pointer-events-auto"
          >
            <FounderPhoneFrame src={asset("/images/projects/Project Images/Updated/RuneHub1.webp")} alt="RuneHub Mobile" />
          </motion.div>
          <motion.div style={{ y: yCenter }} className="w-[30%] aspect-[9/19] -mb-4 z-20 shadow-2xl pointer-events-auto">
            <FounderPhoneFrame src={asset("/images/projects/Project Images/Updated/Rune1.webp")} alt="Rune Mobile" />
          </motion.div>
          <motion.div
            style={{ y: yOuter, rotate: rotateR }}
            className="w-[26%] aspect-[9/19] -ml-12 mb-8 z-10 origin-bottom-left pointer-events-auto"
          >
            <FounderPhoneFrame src={asset("/images/projects/Project Images/Updated/RuneLearn1.webp")} alt="RuneLearn Mobile" />
          </motion.div>
        </div>

        {/* mobile static fan */}
        <div className="flex lg:hidden absolute left-1/2 -translate-x-1/2 top-[38%] items-center justify-center pointer-events-none z-30">
          <div className="w-[80px] h-[160px] -mr-3 z-10 pointer-events-auto flex-shrink-0" style={{ transform: "rotate(-8deg) translateY(8px)" }}>
            <FounderPhoneFrame src={asset("/images/projects/Project Images/Updated/RuneHub1.webp")} alt="RuneHub Mobile" compact />
          </div>
          <div className="w-[88px] h-[176px] z-20 shadow-2xl pointer-events-auto flex-shrink-0">
            <FounderPhoneFrame src={asset("/images/projects/Project Images/Updated/Rune1.webp")} alt="Rune Mobile" compact />
          </div>
          <div className="w-[80px] h-[160px] -ml-3 z-10 pointer-events-auto flex-shrink-0" style={{ transform: "rotate(8deg) translateY(8px)" }}>
            <FounderPhoneFrame src={asset("/images/projects/Project Images/Updated/RuneLearn1.webp")} alt="RuneLearn Mobile" compact />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ container --------------------------------- */

export function Bento() {
  return (
    <div className="relative w-full min-h-screen bg-transparent flex flex-col lg:justify-center lg:items-center overflow-visible lg:overflow-hidden">
      <div className="relative w-full h-auto lg:aspect-[4/3]">
        <div className="relative lg:absolute inset-0 bg-transparent flex flex-col gap-6 p-4 pb-20 lg:p-0 lg:pb-0 lg:block">
          <IdentityCell />
          <PhilosophyCell />
          <div className="hidden lg:block">
            <ClockCell />
          </div>
          <GlobeCell />
          <div className="order-last lg:order-none">
            <ContactCell />
          </div>
          <div className="order-last lg:order-none">
            <FounderCell />
          </div>
        </div>
      </div>
    </div>
  );
}
