"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  Briefcase,
  ChevronDown,
  House,
  LayoutGrid,
  Phone,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, navMore, profile } from "@/lib/data";
import { asset } from "@/lib/asset";
import { useThemeTransition } from "./theme-toggle";
import {
  NavGuestbookIcon,
  NavHeaderDivider,
  NavLabsIcon,
  NavLinksIcon,
  NavThemeIcon,
  NavUsesIcon,
} from "./nav-icons";

/* ------------------------------------------------------------------ */
/*  PillNav — 1:1 rebuild of the parthh.in root-layout header.         */
/*                                                                     */
/*  Desktop: left logo cluster, centred dark pill bar containing       */
/*  [Home About Work Skills] + More (mega dropdown w/ Labs card +      */
/*  Links / Uses / Guestbook) + ─ divider ─ + theme toggle + Book a    */
/*  Call — all INSIDE the pill, exactly like the original. Right side  */
/*  is a single ⌘ command-menu disc.                                   */
/*                                                                     */
/*  Hover: white circle grows from a bottom pivot over the item        */
/*  (scale 1.2, expo.out 0.3s in / 0.5s out — calibrated vs the live   */
/*  original), label slides up out of the clip, black label slides     */
/*  back in — same geometry + easing as the original GSAP timelines.   */
/* ------------------------------------------------------------------ */

/* exact dark-disc surface shared by the pill bar and the ⌘ button */
const DISC =
  "bg-[#111111] border border-white/[0.11] ring-1 ring-black/50 " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.11),inset_0_-1px_0_rgba(0,0,0,0.78),inset_0_0_0_1px_rgba(255,255,255,0.025),0_10px_26px_rgba(0,0,0,0.34)] " +
  "dark:bg-[#111111] dark:border-white/[0.105] dark:ring-white/[0.035] " +
  "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.105),inset_0_-1px_0_rgba(0,0,0,0.86),inset_0_0_0_1px_rgba(255,255,255,0.025),0_12px_34px_rgba(0,0,0,0.54)]";
const DISC_BEFORE =
  "before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:rounded-full before:bg-[linear-gradient(180deg,rgba(255,255,255,0.045),transparent_54%)]";

/* desktop nav item icons (mobile menu rows + a11y) */
const NAV_ICONS = [House, User, Briefcase, LayoutGrid];
const MORE_ICONS = [NavLinksIcon, NavUsesIcon, NavGuestbookIcon];

export function PillNav() {
  /* mirrors the original's refs: n = circles, r = paused timelines,
     i = live tweenTo scrub tweens */
  const circleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const timelines = useRef<(gsap.core.Timeline | null)[]>([]);
  const scrubs = useRef<(gsap.core.Tween | null)[]>([]);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleTheme = useThemeTransition();

  /* measure + build one PAUSED gsap timeline per pill — verbatim port of
     the original: radius = (w²/4 + h²) / 2h, size = ⌈2r⌉+2,
     below = ⌈r−√(r²−w²/4)⌉+1, origin at the circle's top point.
     Timeline segments: circle scale→1.2, label y→-(h+8), hover-label
     y:h+100→0 + opacity 1, all duration:2 power3.out at position 0.
     Hover just scrubs this timeline: tweenTo(end, .3s expo.out) in,
     tweenTo(0, .5s expo.out) out — mid-hover leave reverses smoothly. */
  useLayoutEffect(() => {
    const measure = () => {
      itemRefs.current.forEach((li, i) => {
        const pill = li?.querySelector(".nav-pill") as HTMLElement | null;
        const circle = circleRefs.current[i];
        if (!li || !pill || !circle) return;
        const { width: w, height: h } = pill.getBoundingClientRect();
        if (w === 0 || h === 0) return;
        const radius = (w * w) / 4 / (2 * h) + h / 2;
        const size = Math.ceil(2 * radius) + 2;
        const below =
          Math.ceil(radius - Math.sqrt(Math.max(0, radius * radius - (w * w) / 4))) + 1;
        const origin = size - below;

        circle.style.width = `${size}px`;
        circle.style.height = `${size}px`;
        circle.style.bottom = `-${below}px`;
        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${origin}px`,
        });
        const label = pill.querySelector(".pill-label");
        const labelHover = pill.querySelector(".pill-label-hover");
        if (label) gsap.set(label, { y: 0 });
        if (labelHover) gsap.set(labelHover, { y: Math.ceil(h + 100), opacity: 0 });
        timelines.current[i]?.kill();
        const tl = gsap.timeline({ paused: true });
        tl.to(
          circle,
          { scale: 1.2, xPercent: -50, duration: 2, ease: "power3.out", overwrite: "auto" },
          0,
        );
        if (label)
          tl.to(
            label,
            { y: -(h + 8), duration: 2, ease: "power3.out", overwrite: "auto" },
            0,
          );
        if (labelHover) {
          gsap.set(labelHover, { y: Math.ceil(h + 100), opacity: 0 });
          tl.to(
            labelHover,
            { y: 0, opacity: 1, duration: 2, ease: "power3.out", overwrite: "auto" },
            0,
          );
        }
        timelines.current[i] = tl;
      });
    };
    measure();
    const t = setTimeout(() => {
      measure();
      requestAnimationFrame(measure);
    }, 100);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
      timelines.current.forEach((tl) => tl?.kill());
      scrubs.current.forEach((tw) => tw?.kill());
    };
  }, []);

  /* active pill — parthh.in is ROUTE-based, not scroll-spyed: measured on
     the live site (2026-11), the active pill stays fixed per route (Home
     lit for the whole home page at every scroll offset; /projects keeps
     Work lit through any scroll). Our single-page clone mirrors that with
     click-driven state: the clicked pill lights and stays lit, initial =
     Home. Scrolling never changes the pill. */

  const items = [...nav, { label: "More ", href: "#more" }];

  /* hover in/out — scrub the paused timeline with expo.out from wherever
     it currently is. Timings calibrated against the LIVE parthh.in build
     (2026-11): hover-in scrub = 0.3s (least-squares fit of the measured
     scale time-series: rmse 3.3% @0.3s vs 8.9% @0.6s), hover-out = 0.5s
     (rmse 2.4%). The old bundle used .6s in — the live build is snappier. */
  const hoverIn = (i: number) => {
    const tl = timelines.current[i];
    if (!tl) return;
    scrubs.current[i]?.kill();
    scrubs.current[i] = tl.tweenTo(tl.duration(), {
      duration: 0.3,
      ease: "expo.out",
      overwrite: "auto",
    });
  };
  const hoverOut = (i: number) => {
    const tl = timelines.current[i];
    if (!tl) return;
    scrubs.current[i]?.kill();
    scrubs.current[i] = tl.tweenTo(0, {
      duration: 0.5,
      ease: "expo.out",
      overwrite: "auto",
    });
  };

  /* ---------------- shared pill internals ---------------- */

  const Circle = ({ i }: { i: number }) => (
    <span
      ref={(el) => {
        circleRefs.current[i] = el;
      }}
      className="hover-circle absolute left-1/2 bottom-0 rounded-full z-[1] block pointer-events-none bg-white"
      style={{ willChange: "transform" }}
    />
  );

  const ActiveGlow = ({ i }: { i: number }) =>
    active === i ? (
      <div className="absolute inset-0 -z-10 w-full rounded-full bg-white/[0.025]">
        <div className="absolute -top-[9px] left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full bg-white">
          <div className="absolute -top-2 -left-2 h-6 w-12 rounded-full bg-white/10 blur-md" />
          <div className="absolute -top-1 h-6 w-8 rounded-full bg-white/10 blur-md" />
          <div className="absolute top-0 left-2 h-4 w-4 rounded-full bg-white/10 blur-sm" />
        </div>
      </div>
    ) : null;

  const LabelStack = ({ i, label, chevron }: { i: number; label: string; chevron?: boolean }) => (
    <span className="label-stack relative inline-block leading-[1] z-[2]">
      <span
        className="pill-label relative z-[2] inline-flex items-center gap-1 leading-[1] font-outfit text-sm font-light transition-[text-shadow,color] duration-500"
      >
        {label}
        {chevron && <ChevronDown className="w-3 h-3 opacity-70" />}
      </span>
      <span
        className="pill-label-hover absolute left-0 top-0 z-[3] inline-flex items-center gap-1 font-outfit text-sm font-light text-black whitespace-nowrap"
      >
        {label}
        {chevron && <ChevronDown className="w-3 h-3" />}
      </span>
    </span>
  );

  const pillCls = (i: number) =>
    `nav-pill relative overflow-hidden inline-flex items-center justify-center h-full no-underline rounded-full box-border cursor-pointer px-4 py-1.5 transition-all duration-500 ${
      active === i ? "active-pill text-black" : "text-white/65 hover:text-white/85"
    }`;

  return (
    <>
      {/* ================= desktop ================= */}
      <nav className="fixed top-0 left-0 w-full z-[100] hidden md:flex justify-center pointer-events-none px-6">
        <div className="w-full h-16 md:h-20 flex items-center justify-between transition-all pointer-events-auto">
          {/* left: logo + role badge */}
          <div className="flex items-center gap-4 w-[200px]">
            <Link
              href="#top"
              className="relative flex items-center justify-center transition-all duration-300 hover:scale-105 group"
            >
              <img
                src={asset("/logos/updated/PS-WhiteBg-Circle.webp")}
                alt="Logo"
                width={32}
                height={32}
                decoding="async"
                className="object-contain dark:hidden"
              />
              <img
                src={asset("/logos/updated/PS-transparent-darkmode.webp")}
                alt="Logo"
                width={32}
                height={32}
                decoding="async"
                className="object-contain hidden dark:block"
              />
            </Link>
            <div className="hidden lg:flex items-center gap-3 border-l border-white/10 pl-4 overflow-hidden">
              <div className="relative group/emerald">
                <div className="absolute inset-0 bg-green-600/20 blur-lg rounded-full opacity-50 group-hover/emerald:opacity-100 transition-opacity duration-500" />
                <img
                  src={asset("/icons/emerald.svg")}
                  alt="Emerald"
                  width={18}
                  height={18}
                  className="relative z-10 w-4.5 h-4.5 drop-shadow-[0_0_8px_rgba(22,163,74,0.5)]"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-outfit text-[8px] tracking-[0.3em] uppercase text-neutral-500 dark:text-white/50 leading-none whitespace-nowrap">
                  {profile.eyebrowRole}
                </span>
                <span className="font-outfit text-[9px] tracking-[0.15em] text-green-600 uppercase mt-1 whitespace-nowrap font-medium">
                  {profile.eyebrowTagline}
                </span>
              </div>
            </div>
          </div>

          {/* center: everything lives inside ONE dark pill bar */}
          <div className="flex-1 flex justify-center relative z-50">
            <div className="flex items-center gap-6 transition-none">
              <div
                className={`relative isolate hidden md:flex items-center rounded-full overflow-visible ${DISC} ${DISC_BEFORE} z-[101]`}
                style={{ height: "42px" }}
              >
                <ul className="relative flex items-center m-0 px-1.5 py-1 h-full list-none z-[3] gap-0">
                  {items.map((item, i) => {
                    const isMore = i === nav.length;
                    return (
                      <li
                        key={item.label}
                        ref={(el) => {
                          itemRefs.current[i] = el;
                        }}
                        className={`relative flex h-full ${isMore ? "group" : ""}`}
                      >
                        {isMore ? (
                          <button
                            type="button"
                            className={pillCls(i)}
                            style={{ background: "transparent" }}
                            aria-haspopup="true"
                            onMouseEnter={() => hoverIn(i)}
                            onMouseLeave={() => hoverOut(i)}
                            onClick={() => setActive(i)}
                          >
                            <Circle i={i} />
                            {active === i && <ActiveGlow i={i} />}
                            <LabelStack i={i} label={item.label} chevron />
                          </button>
                        ) : (
                          <Link
                            href={item.href}
                            className={pillCls(i)}
                            style={{ background: "transparent" }}
                            onMouseEnter={() => hoverIn(i)}
                            onMouseLeave={() => hoverOut(i)}
                            onClick={() => setActive(i)}
                          >
                            <Circle i={i} />
                            {active === i && <ActiveGlow i={i} />}
                            <LabelStack i={i} label={item.label} />
                          </Link>
                        )}

                        {/* More mega dropdown — pure CSS group-hover, like the original */}
                        {isMore && (
                          <div className="absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[530px] bg-white/95 dark:bg-[#0a0a0a]/90 backdrop-blur-xl border border-neutral-200 dark:border-white/10 rounded-3xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 shadow-2xl overflow-hidden flex flex-row gap-2 z-[50]">
                            {/* Labs card */}
                            <Link
                              href="#work"
                              className="w-[260px] shrink-0 relative overflow-hidden rounded-2xl border border-black/10 dark:border-white/[0.14] dark:border-t-white/[0.25] hover:border-black/20 dark:hover:border-white/30 bg-neutral-200 dark:bg-[#0a0a0a] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.4)] transition-all duration-500 ease-out group/labs flex flex-col justify-end p-5"
                            >
                              <NavLabsIcon className="absolute inset-0 m-auto w-44 h-44 group-hover/labs:scale-105 transition-transform duration-500 ease-out" />
                              <div className="absolute top-5 left-5 z-10">
                                <h3 className="font-outfit text-xl font-bold text-neutral-900 dark:text-white">
                                  Labs
                                </h3>
                              </div>
                            </Link>
                            {/* link rows */}
                            <div className="flex-1 flex flex-col gap-2 min-w-0">
                              {navMore.map((l, mi) => {
                                const Icon = MORE_ICONS[mi % MORE_ICONS.length];
                                return (
                                  <Link
                                    key={l.label}
                                    href={l.href}
                                    className="group flex items-center gap-4 p-3 rounded-2xl bg-neutral-100/80 dark:bg-white/5 hover:bg-neutral-200/80 dark:hover:bg-white/10 border border-transparent dark:border-white/5 transition-all duration-200"
                                  >
                                    <Icon className="w-6 h-6 shrink-0" />
                                    <div className="flex flex-col gap-0.5 truncate">
                                      <span className="text-[15px] font-outfit font-semibold text-neutral-900 dark:text-white leading-none truncate">
                                        {l.label}
                                      </span>
                                      <span className="text-[13px] font-outfit text-neutral-500 dark:text-neutral-400 font-normal truncate">
                                        {l.sub}
                                      </span>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}

                  {/* divider inside the pill */}
                  <li className="relative flex h-full items-center">
                    <div className="w-[1px] h-4 bg-white/10 mx-2" />
                  </li>

                  {/* theme toggle INSIDE the pill */}
                  <li className="relative flex h-full">
                    <button
                      type="button"
                      onClick={(e) => toggleTheme(e.currentTarget)}
                      aria-label="Toggle theme"
                      className="group relative inline-flex items-center justify-center h-full overflow-hidden rounded-full bg-white/[0.035] border border-white/[0.09] px-3 py-1.5 text-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.09),inset_0_-1px_0_rgba(0,0,0,0.55)] transition-all duration-300 hover:bg-white/[0.07] hover:text-white dark:bg-white/[0.035] dark:border-white/[0.095] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.09),inset_0_-1px_0_rgba(0,0,0,0.62)] dark:hover:bg-white/[0.075] cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5 min-w-[14px]">
                        <NavThemeIcon className="text-white/70 transition-colors duration-300 group-hover:text-white" />
                      </div>
                    </button>
                  </li>

                  {/* Book a Call INSIDE the pill */}
                  <li className="relative flex h-full">
                    <Link
                      href="#contact"
                      className="book-call-pill group relative isolate inline-flex items-center justify-center h-full overflow-hidden rounded-full border px-4 py-1.5 text-sm whitespace-nowrap transition-all duration-300 font-outfit cursor-pointer ml-2"
                    >
                      <span className="relative z-[2]">Book a Call</span>
                      <div
                        aria-hidden="true"
                        className="book-call-glow absolute bottom-0 left-0 h-px w-full rounded-full"
                      />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* right: single ⌘ command-menu disc */}
          <div className="hidden md:flex items-center justify-end w-[200px]">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-command-menu"))}
              aria-label="Open Command Menu"
              className={`group relative isolate flex items-center justify-center w-11 h-11 rounded-full ${DISC} ${DISC_BEFORE} transition-all duration-300 hover:border-white/[0.18] hover:bg-[#151515] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(0,0,0,0.78),0_12px_30px_rgba(0,0,0,0.4)] cursor-pointer`}
            >
              <span className="relative z-[2] text-white/70 transition-colors duration-300 group-hover:text-white">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* click-away overlay while the mobile pill is expanded */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[99] md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ================= mobile: expanding glass pill ================= */}
      <div className="md:hidden fixed top-4 left-0 w-full flex justify-center z-[100] px-4">
        <motion.div
          initial={{ opacity: 0, y: -12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.28, ease: "circOut" }}
          className="w-full flex justify-center"
        >
          <motion.div
            layout
            transition={{ duration: 0.4, ease: [0.5, 1.5, 0.5, 1] }}
            style={{ borderRadius: "24px" }}
            className={`bg-white/80 dark:bg-[#0a0a0a]/60 backdrop-blur-xl border border-neutral-200 dark:border-white/10 shadow-lg shadow-black/10 dark:shadow-black/20 overflow-hidden ${
              mobileOpen ? "w-[92vw]" : "w-full max-w-[420px]"
            }`}
          >
            <div className="flex flex-col w-full relative z-30">
              {/* header row */}
              <div
                className="h-[48px] w-full flex items-center px-5 shrink-0 gap-3"
                onClick={() => setMobileOpen((o) => !o)}
                role="button"
                aria-expanded={mobileOpen}
                aria-label="Toggle menu"
              >
                <Link
                  href="#top"
                  className="relative z-30"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={asset("/logos/updated/PS-WhiteBg-Circle.webp")}
                    alt="Logo"
                    width={28}
                    height={28}
                    decoding="async"
                    className="object-contain dark:hidden"
                  />
                  <img
                    src={asset("/logos/updated/PS-transparent-darkmode.webp")}
                    alt="Logo"
                    width={28}
                    height={28}
                    decoding="async"
                    className="object-contain hidden dark:block"
                  />
                </Link>
                <NavHeaderDivider />
                <span className="font-outfit text-neutral-800 dark:text-white/90 text-xs font-medium tracking-wide flex-1">
                  {profile.name}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleTheme(e.currentTarget);
                  }}
                  aria-label="Toggle theme"
                  className="relative z-30 flex items-center justify-center w-8 h-8 rounded-full bg-neutral-200/50 dark:bg-white/10 hover:bg-neutral-300/50 dark:hover:bg-white/20 transition-all duration-300"
                >
                  <NavThemeIcon size={16} className="text-neutral-600 dark:text-white" />
                </button>
              </div>

              {/* expanding menu */}
              <AnimatePresence>
                {mobileOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.5, 1.5, 0.5, 1] }}
                    className="flex flex-col gap-0.5 px-3 pb-4 max-h-[65vh] overflow-y-auto overscroll-contain scrollbar-thin scrollbar-thumb-neutral-300 dark:scrollbar-thumb-white/20 scrollbar-track-transparent"
                    style={{ touchAction: "pan-y", scrollBehavior: "smooth" }}
                  >
                    {nav.map((item, i) => {
                      const Icon = NAV_ICONS[i % NAV_ICONS.length];
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => {
                            setMobileOpen(false);
                            setActive(i);
                          }}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl font-outfit transition-all ${
                            active === i
                              ? "bg-neutral-200/80 dark:bg-white/10 text-neutral-900 dark:text-white font-medium"
                              : "text-neutral-600 dark:text-white/70 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5"
                          }`}
                        >
                          <span className="opacity-70">
                            <Icon className="w-5 h-5" />
                          </span>
                          <span className="text-sm">{item.label}</span>
                        </Link>
                      );
                    })}
                    <div className="h-px bg-neutral-200 dark:bg-white/10 my-1 mx-2" />
                    {navMore.map((l, mi) => {
                      const Icon = MORE_ICONS[mi % MORE_ICONS.length];
                      return (
                        <Link
                          key={l.label}
                          href={l.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-600 dark:text-white/70 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5 font-outfit transition-all"
                        >
                          <span className="w-5 h-5 shrink-0 opacity-70">
                            <Icon className="w-5 h-5" />
                          </span>
                          <span className="text-sm">{l.label}</span>
                        </Link>
                      );
                    })}
                    <Link
                      href="#contact"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-neutral-900 dark:bg-white/10 text-white dark:text-white hover:bg-neutral-800 dark:hover:bg-white/15 font-outfit transition-all"
                    >
                      <span className="opacity-70">
                        <Phone className="w-5 h-5" />
                      </span>
                      <span className="text-sm font-medium">Book a Call</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        window.dispatchEvent(new CustomEvent("open-command-menu"));
                      }}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-600 dark:text-white/70 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5 font-outfit transition-all w-full text-left"
                    >
                      <div className="w-5 h-5 flex items-center justify-center opacity-70">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
                        </svg>
                      </div>
                      <span className="text-sm">Command Menu</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
