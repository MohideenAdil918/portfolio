"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { voices, voicesIntro, type Voice } from "@/lib/data";

/* ------------------------------------------------------------------ */
/*  Voices — desktop: two horizontal marquee rows gliding opposite     */
/*  directions (GSAP to(-scrollWidth/2) → framer-motion loop);         */
/*  mobile: stacked cards. Cards: avatar with spin-slow gradient       */
/*  ring, uppercase clash header, dotted-noise quote panel.            */
/* ------------------------------------------------------------------ */

function LogoMark({ logo }: { logo: Voice["logo"] }) {
  const cls = "w-full h-full fill-current";
  switch (logo) {
    case "trend":
      return (
        <svg viewBox="0 0 24 24" className={cls}>
          <path d="M21 7L13 15L9 11L3 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M21 7H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M21 7V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case "info":
      return (
        <svg viewBox="0 0 24 24" className={cls}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2zm4 8h-2V9h2v8z" />
        </svg>
      );
    case "layers":
      return (
        <svg viewBox="0 0 24 24" className={cls}>
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
        </svg>
      );
    case "google":
      return (
        <svg viewBox="0 0 24 24" className={cls}>
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      );
    case "amazon":
      return (
        <svg viewBox="0 0 24 24" className={cls}>
          <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.743-2.64 1.316-4.185 1.726a17.617 17.617 0 01-10.951-.577 17.88 17.88 0 01-5.43-3.35c-.275-.248-.36-.476-.106-.34zM22.248 16.09l-.508-.143c-1.78-.508-3.648-.762-5.605-.762-2.92 0-5.73.61-8.435 1.83-.432.195-.72.074-.864-.365-.137-.416.034-.663.51-.764.48-.1.96-.187 1.437-.262 2.07-.32 4.184-.48 6.343-.48 1.962 0 3.91.21 5.843.633.477.104.71.34.704.703-.005.304-.168.503-.425.61z" />
          <path d="M14.338 7.088c0-1.275-.317-2.327-.952-3.158-.635-.83-1.47-1.246-2.506-1.246-.996 0-1.79.398-2.385 1.194-.593.796-.89 1.838-.89 3.128 0 1.264.313 2.294.94 3.094.628.8 1.473 1.2 2.536 1.2.996 0 1.79-.406 2.385-1.217.594-.81.872-1.85.872-3.005z" />
        </svg>
      );
    case "microsoft":
      return (
        <svg viewBox="0 0 24 24" className={cls}>
          <path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z" />
        </svg>
      );
    case "meta":
      return (
        <svg viewBox="0 0 24 24" className={cls}>
          <path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a4.118 4.118 0 001.115 1.962c.58.59 1.243.962 1.97 1.08.605.097 1.293-.017 2.052-.354.738-.327 1.505-.82 2.3-1.485.795-.665 1.605-1.47 2.433-2.42l2.92 4.04c.272.32.547.546.825.68.278.133.59.2.937.2.478 0 .9-.166 1.261-.498.361-.332.604-.777.728-1.335.054-.242.08-.537.08-.887 0-.727-.182-1.63-.548-2.71-.365-1.078-.956-2.365-1.773-3.86-.818-1.494-1.857-3.168-3.117-5.023l1.375-2.02c.473-.695.887-1.266 1.243-1.711.355-.446.73-.79 1.123-1.033.394-.243.847-.364 1.36-.364.434 0 .834.09 1.2.272.364.181.64.423.826.726.186.302.28.635.28.998 0 .398-.107.808-.32 1.23-.213.423-.606 1.036-1.178 1.838l1.433 1.985c.478-.626.87-1.2 1.178-1.72.308-.52.538-1.035.692-1.546.154-.51.23-1.037.23-1.578 0-.829-.19-1.548-.57-2.157a3.776 3.776 0 00-1.585-1.402C19.39 4.15 18.694 4 17.93 4c-.696 0-1.318.108-1.868.323-.55.216-1.043.504-1.479.865-.436.361-.855.805-1.256 1.332-.4.528-.82 1.128-1.258 1.801l-.98 1.47-.961-1.47c-.453-.69-.888-1.3-1.305-1.83a7.27 7.27 0 00-1.32-1.356 4.014 4.014 0 00-1.587-.77z" />
        </svg>
      );
  }
}

const avatarHues = ["#3b82f6", "#a855f7", "#f59e0b", "#10b981", "#ef4444", "#6366f1", "#ec4899"];

function TestimonialCard({ v }: { v: Voice }) {
  const hue = avatarHues[v.author.charCodeAt(0) % avatarHues.length];
  return (
    <div className="flex flex-col h-[330px] w-[528px] max-w-[86vw] rounded-[10px] border border-black/10 dark:border-[rgb(22,22,22)] bg-neutral-100 dark:bg-[rgb(10,10,10)] flex-shrink-0">
      <div className="flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-4">
          <div className="relative flex-shrink-0">
            <div
              className="absolute -inset-1 rounded-full opacity-50 animate-spin-slow"
              style={{ background: `conic-gradient(from 0deg, ${hue}, transparent 70%)` }}
            />
            <AvatarCircle name={v.author} hue={hue} size={64} />
          </div>
          <div className="flex flex-col gap-1">
            <h6 className="text-neutral-900 dark:text-white text-[18px] font-semibold leading-tight uppercase tracking-wide font-clash">
              {v.author}
            </h6>
            <p className="text-neutral-500 dark:text-[rgb(128,128,128)] text-[13px] leading-tight uppercase tracking-wider font-clash">
              {v.position}
            </p>
          </div>
        </div>
        <div className="w-[50px] h-[50px] flex items-center justify-center opacity-60 text-neutral-900 dark:text-white">
          <LogoMark logo={v.logo} />
        </div>
      </div>
      <div className="flex-1 relative rounded-[10px] border border-black/5 dark:border-[rgb(22,22,22)] mx-6 mb-4 overflow-hidden" style={{ minHeight: "200px" }}>
        <div className="relative z-10 p-6 bg-white dark:bg-black h-full flex items-start">
          <h5
            className="text-neutral-800 dark:text-white font-semibold uppercase font-clash"
            style={{ fontSize: "24px", lineHeight: "24px", letterSpacing: "0px", fontWeight: 600 }}
          >
            &ldquo;{v.content}&rdquo;
          </h5>
        </div>
        <div className="dotted-noise absolute inset-0 opacity-[0.06] pointer-events-none" />
      </div>
    </div>
  );
}

function AvatarCircle({ name, hue, size }: { name: string; hue: string; size: number }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
  return (
    <span
      className="relative rounded-full flex items-center justify-center font-clash font-bold text-white border-2 border-black/10 dark:border-black"
      style={{ width: size, height: size, background: `linear-gradient(140deg, ${hue}, ${hue}88)`, fontSize: size * 0.34 }}
    >
      {initials}
    </span>
  );
}

function MarqueeRow({
  items,
  direction,
  speed,
}: {
  items: Voice[];
  direction: "left" | "right";
  speed: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (ref.current) setWidth(ref.current.scrollWidth / 2);
  }, []);

  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden infinite-marquee-mask">
      <motion.div
        ref={ref}
        className="flex gap-6 w-max"
        initial={false}
        animate={width ? { x: direction === "left" ? [-0, -width] : [-width, 0] } : {}}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((v, i) => (
          <TestimonialCard key={`${direction}-${v.author}-${i}`} v={v} />
        ))}
      </motion.div>
    </div>
  );
}

function Heading() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { rootMargin: "-100px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="text-center mb-12 md:mb-16 px-4"
      id="voices"
    >
      <p className="mb-3 text-xs font-outfit tracking-widest text-neutral-500 dark:text-white/70 uppercase md:text-sm">
        {voicesIntro.eyebrow}
      </p>
      <h2 className="font-medium tracking-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
        <span className="text-neutral-900 dark:text-white font-semibold font-outfit">
          {voicesIntro.headingPlain}{" "}
        </span>
        <span className="text-colorfull animate-gradient-x font-nyght tracking-wide">
          {voicesIntro.headingAccent}
        </span>
      </h2>
    </motion.div>
  );
}

/* mobile list */
function MobileList() {
  return (
    <div className="px-4">
      <div className="flex flex-col gap-4">
        {voices.map((v, i) => (
          <motion.div
            key={v.author}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col rounded-[10px] border border-black/10 dark:border-[rgb(22,22,22)] bg-neutral-100 dark:bg-[rgb(10,10,10)]"
          >
            <TestimonialCardMobile v={v} index={i} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TestimonialCardMobile({ v, index }: { v: Voice; index: number }) {
  const hue = avatarHues[v.author.charCodeAt(0) % avatarHues.length];
  return (
    <>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative flex-shrink-0">
            <div
              className="absolute -inset-0.5 rounded-full opacity-50 animate-spin-slow"
              style={{ background: `conic-gradient(from 0deg, ${hue}, transparent 70%)` }}
            />
            <AvatarCircle name={v.author} hue={hue} size={48} />
          </div>
          <div className="flex flex-col gap-0.5">
            <h6 className="text-neutral-900 dark:text-white text-[14px] font-semibold leading-tight uppercase tracking-wide font-clash">
              {v.author}
            </h6>
            <p className="text-neutral-500 dark:text-[rgb(128,128,128)] text-[11px] leading-tight uppercase tracking-wider font-clash">
              {v.position}
            </p>
          </div>
        </div>
        <div className="w-[36px] h-[36px] flex items-center justify-center opacity-60 text-neutral-900 dark:text-white">
          <LogoMark logo={v.logo} />
        </div>
      </div>
      <div className="relative rounded-[10px] border border-black/5 dark:border-[rgb(22,22,22)] mx-3 mb-3 overflow-hidden">
        <div className="relative z-10 p-4 bg-white dark:bg-black">
          <p
            className="text-neutral-800 dark:text-white font-semibold uppercase font-clash"
            style={{ fontSize: "16px", lineHeight: "20px", fontWeight: 600 }}
          >
            &ldquo;{v.content}&rdquo;
          </p>
        </div>
        <div className="dotted-noise absolute inset-0 opacity-[0.06] pointer-events-none" />
      </div>
      {index >= 0 ? null : null}
    </>
  );
}

export function Voices() {
  const [isSmall, setIsSmall] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    const check = () => setIsSmall(window.innerWidth < 768);
    const t = setTimeout(check, 0);
    window.addEventListener("resize", check, { passive: true });
    return () => {
      window.removeEventListener("resize", check);
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, []);

  const first = voices.slice(0, 4);
  const rest = [...voices.slice(4), voices[0]];

  return (
    <section className="relative w-full z-30 py-16 md:py-24 overflow-hidden">
      <Heading />
      {mounted ? (
        isSmall ? (
          <MobileList />
        ) : (
          <div className="flex flex-col gap-6">
            <MarqueeRow items={first} direction="left" speed={40} />
            <MarqueeRow items={rest} direction="right" speed={45} />
          </div>
        )
      ) : (
        <div className="h-[700px]" />
      )}
    </section>
  );
}
