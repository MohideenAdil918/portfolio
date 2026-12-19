"use client";

import { useEffect, useState } from "react";
import { curtainsIntro } from "@/lib/data";
import { asset } from "@/lib/utils";

/* ==================================================================== */
/*  LiveTouch — the "main bento" grid of parthh.in, replicated 1:1 from  */
/*  the production chunk (LiveTouch-DxYPrJ-z.js):                        */
/*                                                                       */
/*    section.relative.w-full.z-30.my-20.py-10                           */
/*      └─ container px-4 sm:px-6 lg:px-8                                */
/*          ├─ h2  "Behind the Curtains / Decoding logic && the lyrics"  */
/*          └─ .mt-20.grid.grid-cols-1.gap-4.md:grid-cols-3              */
/*              ├─ h-[350px]  PromoCard   (glowing red arc art, brand)   */
/*              ├─ h-[350px]  GuestbookCard ("Leave your signature")     */
/*              └─ h-[350px]  NowPlayingCard (Spotify vinyl, spinning)   */
/* ==================================================================== */

/* ------------------------- 1. glowing arc art ------------------------- */
/* Four concentric blurred circles whose tops form the red dome.         */
/* e = 1050 (center y), r = sqrt(325000) ≈ 570.08                        */

function ArcArt() {
  const cy = 1050;
  const r = 570.08;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden mix-blend-screen [--wensity-arc-mid:0.62] [--wensity-arc-tight:0.82] [--wensity-arc-depth:0.9] [--wensity-arc-peak:0.88]"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 900 700"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient
            id="wensity-arc-stroke"
            x1="0"
            y1="0"
            x2="900"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1f0006" stopOpacity="0" />
            <stop offset="2%" stopColor="#38000a" stopOpacity="0.5" />
            <stop offset="10%" stopColor="#6a0d0e" stopOpacity="0.92" />
            <stop offset="28%" stopColor="#b31614" stopOpacity="1" />
            <stop offset="50%" stopColor="#cd1c18" />
            <stop offset="72%" stopColor="#b31614" stopOpacity="1" />
            <stop offset="90%" stopColor="#6a0d0e" stopOpacity="0.92" />
            <stop offset="98%" stopColor="#38000a" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#1f0006" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="wensity-arc-depth"
            x1="450"
            y1={cy - r - 30}
            x2="450"
            y2={cy - r + 190}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ff8a73" stopOpacity="0.82" />
            <stop offset="18%" stopColor="#ff8a73" stopOpacity="0.78" />
            <stop offset="42%" stopColor="#cd1c18" stopOpacity="1" />
            <stop offset="68%" stopColor="#9b1313" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38000a" stopOpacity="0" />
          </linearGradient>
          <radialGradient
            id="wensity-arc-peak"
            cx="450"
            cy={cy - r + 8}
            r="260"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ff8a73" stopOpacity="0.88" />
            <stop offset="12%" stopColor="#ff8a73" stopOpacity="0.82" />
            <stop offset="28%" stopColor="#f15a45" stopOpacity="0.78" />
            <stop offset="48%" stopColor="#cd1c18" stopOpacity="0.65" />
            <stop offset="72%" stopColor="#9b1313" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#38000a" stopOpacity="0" />
          </radialGradient>
          <filter
            id="wensity-arc-blur-mid"
            x="-80%"
            y="-50%"
            width="260%"
            height="200%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="29" />
          </filter>
          <filter
            id="wensity-arc-blur-tight"
            x="-60%"
            y="-40%"
            width="220%"
            height="180%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter
            id="wensity-arc-blur-crest"
            x="-50%"
            y="-35%"
            width="200%"
            height="170%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="11" />
          </filter>
          <linearGradient
            id="wensity-arc-fade-y"
            x1="0"
            y1="0"
            x2="0"
            y2="700"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="18%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </linearGradient>
          <mask id="wensity-arc-mask">
            <rect width="900" height="700" fill="url(#wensity-arc-fade-y)" />
          </mask>
        </defs>
        <g mask="url(#wensity-arc-mask)">
          <circle
            cx="450"
            cy={cy}
            r={r}
            stroke="url(#wensity-arc-stroke)"
            strokeWidth="97"
            fill="none"
            opacity="var(--wensity-arc-mid)"
            filter="url(#wensity-arc-blur-mid)"
          />
          <circle
            cx="450"
            cy={cy}
            r={r}
            stroke="url(#wensity-arc-stroke)"
            strokeWidth="55"
            fill="none"
            opacity="var(--wensity-arc-tight)"
            filter="url(#wensity-arc-blur-tight)"
          />
          <circle
            cx="450"
            cy={cy}
            r={r}
            stroke="url(#wensity-arc-depth)"
            strokeWidth="30"
            fill="none"
            opacity="var(--wensity-arc-depth)"
            filter="url(#wensity-arc-blur-tight)"
          />
          <circle
            cx="450"
            cy={cy}
            r={r}
            stroke="url(#wensity-arc-peak)"
            strokeWidth="24"
            fill="none"
            opacity="var(--wensity-arc-peak)"
            filter="url(#wensity-arc-blur-crest)"
          />
        </g>
      </svg>
    </div>
  );
}

/* ------------------------- 2. brand promo card ------------------------ */

function PromoCard() {
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-black/10 bg-white transition-all duration-500 hover:border-black/20 dark:border-white/[0.08] dark:bg-black dark:hover:border-white/20">
      <ArcArt />
      {/* full-card link overlay (matches real DOM) */}
      <a
        href="https://ui.wensity.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Explore Wensity UI"
        className="absolute inset-0 z-20"
      />
      <div className="p-6 flex flex-col h-full justify-between relative z-10 pointer-events-none">
        {/* top row: logo mark + gradient wordmark */}
        <div className="flex items-center gap-2">
          <svg
            width="24"
            height="24"
            viewBox="0 0 64 64"
            fill="none"
            className="shrink-0 text-neutral-950 dark:text-white"
          >
            <path d="M12 44L28 12H44L28 44H12Z" fill="currentColor" />
            <path d="M20 52L36 20H52L36 52H20Z" fill="#cd1c18" />
          </svg>
          <span
            aria-label="Wensity"
            role="img"
            className="h-[28px] w-[116px] bg-gradient-to-br from-[#ffb09f] via-[#cd1c18] to-[#7a0f10] [mask-image:url('https://pub-7c5703d1313e4155a3eb9f4dacdbabc6.r2.dev/images/wensity-wordmark.svg')] [mask-position:left_center] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-image:url('https://pub-7c5703d1313e4155a3eb9f4dacdbabc6.r2.dev/images/wensity-wordmark.svg')] [-webkit-mask-position:left_center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain]"
          />
        </div>
        {/* middle headline */}
        <div className="mb-auto mt-8">
          <p
            className="text-3xl font-medium leading-[1.15] tracking-tight text-neutral-950 dark:text-white md:text-4xl"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Components, blocks{" "}
            <span className="text-colorfull animate-gradient-x font-nyght italic">
              &amp; templates.
            </span>
          </p>
        </div>
        {/* bottom row: domain + Explore */}
        <div className="mt-auto flex items-center justify-between">
          <span
            className="truncate font-mono text-xs text-neutral-500 dark:text-white/30"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            ui.wensity.com
          </span>
          <span className="flex items-center gap-1.5 text-sm font-medium text-neutral-950 dark:text-white">
            <span className="relative">
              Explore
              <span className="absolute left-0 -bottom-0.5 h-px w-full bg-current scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 15 15"
            >
              <path
                d="M3 7.5h9M8.5 4l3.5 3.5-3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------- 3. guestbook card -------------------------- */

const guestAvatars = [
  { src: asset("/images/testimonials/armaan.webp"), alt: "Armaan" },
  { src: asset("/images/testimonials/gaurav.webp"), alt: "Gaurav" },
  { src: asset("/images/testimonials/yuvika.webp"), alt: "Yuvika" },
];

function GuestbookCard() {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl bg-neutral-100 dark:bg-black/40 backdrop-blur-sm border border-black/10 dark:border-white/[0.08] h-full transition-all duration-300 hover:border-black/20 dark:hover:border-white/20">
      <div className="flex-1 flex flex-col justify-between p-6">
        <div>
          <span
            className="text-sm text-neutral-500 dark:text-white/40 uppercase tracking-[0.2em]"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Visitors
          </span>
        </div>
        <div className="py-4">
          <h3 className="text-4xl md:text-5xl font-medium text-neutral-900 dark:text-white leading-[1.1] tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Leave your
            <br />
            <span className="text-colorfull animate-gradient-x font-nyght italic">
              signature
            </span>
          </h3>
        </div>
        <div className="space-y-5">
          <p
            className="text-lg text-neutral-600 dark:text-white/50 leading-relaxed"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Let me know you were here.
          </p>
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-4 hidden sm:flex">
              <div className="flex -space-x-3">
                {guestAvatars.map((a) => (
                  <img
                    key={a.alt}
                    src={a.src}
                    alt={a.alt}
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="w-9 h-9 rounded-full border-2 border-white dark:border-black/50 object-cover"
                  />
                ))}
              </div>
              <span
                className="text-base text-neutral-500 dark:text-white/30"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Join others
              </span>
            </div>
            <div className="flex items-center gap-2 group-hover:gap-2.5 transition-all duration-300 w-full sm:w-auto justify-end">
              <a
                href="mailto:mohideenadil@gmail.com?subject=Guestbook"
                className="runeai-gemini-btn rounded-full font-bold px-5 py-2.5 z-10 w-full sm:w-auto"
              >
                <span
                  className="text-sm font-medium"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Sign Guestbook
                </span>
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------- 4. now-playing vinyl card --------------------- */
/* Same fallback track the live component serves when its API is idle.   */

const track = {
  isPlaying: false,
  title: "Another Story",
  artist: "Nicholas Hooper",
  album: "Harry Potter And The Order Of The Phoenix",
  albumArt:
    "https://i.scdn.co/image/ab67616d0000b273131830d267848232447ba5d5",
  url: "https://open.spotify.com/track/7k5TW0wfpXnb39IhRwoSq7",
};

function NowPlayingCard() {
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-neutral-100 dark:bg-black/40 backdrop-blur-sm border border-black/10 dark:border-white/[0.08] h-full transition-all duration-300 hover:border-black/20 dark:hover:border-white/20">
      <div className="size-full">
        {/* blurred album backdrop */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 transition-opacity duration-700 ease-in-out group-hover:opacity-25"
          style={{ backgroundImage: `url('${track.albumArt}')`, filter: "blur(2px)" }}
        />
        <div className="relative h-full p-6">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 168 168" className="size-6">
              <path
                fill="#1ED760"
                d="M83.996.277C37.747.277.253 37.77.253 84.019c0 46.251 37.494 83.741 83.743 83.741 46.254 0 83.744-37.49 83.744-83.741 0-46.246-37.49-83.738-83.745-83.738l.001-.004zm38.404 120.78a5.217 5.217 0 01-7.18 1.73c-19.662-12.01-44.414-14.73-73.564-8.07a5.222 5.222 0 01-6.249-3.93 5.213 5.213 0 013.926-6.25c31.9-7.291 59.263-4.15 81.337 9.34 2.46 1.51 3.24 4.72 1.73 7.18zm10.25-22.805c-1.89 3.075-5.91 4.045-8.98 2.155-22.51-13.839-56.823-17.846-83.448-9.764-3.453 1.043-7.1-.903-8.148-4.35a6.538 6.538 0 014.354-8.143c30.413-9.228 68.222-4.758 94.072 11.127 3.07 1.89 4.04 5.91 2.15 8.976v-.001zm.88-23.744c-26.99-16.031-71.52-17.505-97.289-9.684-4.138 1.255-8.514-1.081-9.768-5.219a7.835 7.835 0 015.221-9.771c29.581-8.98 78.756-7.245 109.83 11.202a7.823 7.823 0 012.74 10.733c-2.2 3.722-7.02 4.949-10.73 2.739z"
              />
            </svg>
            <h2
              className="text-lg font-medium text-neutral-900 dark:text-white"
              style={{ fontFamily: "'Outfit', 'Outfit-Regular', sans-serif" }}
            >
              {track.isPlaying ? "Listening Now" : "Last Played"}
            </h2>
          </div>
          <p
            className="mt-2 line-clamp-4 max-h-[150px] overflow-hidden text-base font-extralight tracking-wide text-neutral-600 dark:text-zinc-300"
            style={{ fontFamily: "'Outfit', 'Outfit-Regular', sans-serif" }}
          >
            {track.isPlaying ? "I'm listening to " : "I recently listened to "}
            <a
              className="font-medium text-neutral-900 dark:text-white/80"
              href={track.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {track.title}
            </a>{" "}
            by{" "}
            <a
              className="font-medium text-neutral-900 dark:text-white/80"
              href={track.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {track.artist}
            </a>{" "}
            from the album{" "}
            <a
              className="font-medium text-neutral-900 dark:text-white/80"
              href={track.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {track.album}
            </a>
          </p>
          {/* vinyl record (rises 16px on hover) */}
          <div className="user-select-none pointer-events-none absolute -bottom-0 left-1/2 -translate-x-1/2 transition-all duration-300 group-hover:bottom-4">
            <svg
              width="179"
              height="171"
              viewBox="0 0 179 171"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="89.5" cy="104.5" r="89.5" fill="#3C3C3F" />
              <circle cx="89.501" cy="104.5" r="87.06" stroke="#6C6D70" strokeWidth="1.3" />
              <circle cx="89.4992" cy="104.5" r="80.3" stroke="#4D4E52" strokeWidth="0.5" />
              <circle cx="89.4995" cy="104.5" r="69.56" stroke="#4D4E52" strokeWidth="0.5" />
              <circle cx="89.4995" cy="104.5" r="65.98" stroke="#4D4E52" strokeWidth="0.5" />
              <circle cx="89.4999" cy="104.5" r="49.87" stroke="#4D4E52" strokeWidth="0.5" />
              <g
                className={track.isPlaying ? "animate-spin" : "group-hover:animate-spin"}
                style={{ transformOrigin: "89.5001px 104.5px", animationDuration: "8s" }}
              >
                <circle cx="89.5001" cy="104.5" r="39.13" fill="#4D4E52" stroke="#4D4E52" strokeWidth="0.5" />
                <clipPath id="albumClip">
                  <circle cx="89.5001" cy="104.5" r="35" />
                </clipPath>
                <image
                  href={track.albumArt}
                  x="54.5001"
                  y="69.5"
                  width="70"
                  height="70"
                  clipPath="url(#albumClip)"
                />
              </g>
              <circle cx="89.5009" cy="104.5" r="3.58" fill="#4D4E52" />
              <circle cx="89.5009" cy="104.5" r="3.33" stroke="white" strokeOpacity="0.3" strokeWidth="0.5" />
              <g filter="url(#filter0_f_161_134)">
                <path
                  d="M88.5 97L46 26C84.8 5.60003 121.833 18.5 135.5 27.5L88.5 97Z"
                  fill="white"
                  fillOpacity="0.15"
                  style={{ mixBlendMode: "soft-light" }}
                />
              </g>
              <path d="M60 22.5C69.6667 18.6667 95.1 13.3 119.5 22.5" stroke="url(#paint0_linear_161_134)" />
              <path
                d="M59 46C73.5 38.5 96 34 118.5 45.5"
                stroke="url(#paint1_linear_161_134)"
                strokeOpacity="0.3"
              />
              <defs>
                <filter
                  id="filter0_f_161_134"
                  x="31"
                  y="0.119873"
                  width="119.5"
                  height="111.88"
                  filterUnits="userSpaceOnUse"
                  colorInterpolationFilters="sRGB"
                >
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                  <feGaussianBlur stdDeviation="7.5" result="effect1_foregroundBlur_161_134" />
                </filter>
                <linearGradient
                  id="paint0_linear_161_134"
                  x1="60"
                  y1="19.9601"
                  x2="119.5"
                  y2="19.9601"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="white" stopOpacity="0" />
                  <stop offset="0.51" stopColor="white" />
                  <stop offset="1" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <linearGradient
                  id="paint1_linear_161_134"
                  x1="60"
                  y1="40.9601"
                  x2="119.5"
                  y2="40.9601"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="white" stopOpacity="0" />
                  <stop offset="0.51" stopColor="white" />
                  <stop offset="1" stopColor="white" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          {/* album sleeve peeking from the bottom edge */}
          <a
            href={track.url}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -bottom-28 left-1/2 -translate-x-1/2"
          >
            <div
              className="h-[210px] w-[210px] rounded-sm bg-cover bg-center shadow-xl"
              style={{ backgroundImage: `url('${track.albumArt}')` }}
            />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ section ------------------------------- */

export function LiveTouch() {
  return (
    <section className="relative w-full z-30 my-20 py-10" id="contact">
      <div className="relative mx-auto w-full px-4 sm:px-6 lg:px-8">
          <h2 className="relative z-2 text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-balance text-center mb-4 md:mb-4 max-w-xl mx-auto">
            <p
              className="mb-3 text-xs font-outfit tracking-widest text-neutral-500 dark:text-white/70 uppercase md:text-sm"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {curtainsIntro.eyebrow}
            </p>
            <span>
              <span
                className="font-semibold text-neutral-900 dark:text-white"
                style={{ fontFamily: "'Outfit', 'Outfit-Regular', sans-serif" }}
              >
                {curtainsIntro.headingPlain}
              </span>{" "}
              <span className="text-colorfull animate-gradient-x font-nyght tracking-wide">
                {curtainsIntro.headingAccent}
              </span>
            </span>
          </h2>
          <div className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="h-[350px]">
              <PromoCard />
            </div>
            <div className="h-[350px]">
              <GuestbookCard />
            </div>
            <div className="h-[350px]">
              <NowPlayingCard />
            </div>
          </div>
        </div>
    </section>
  );
}
