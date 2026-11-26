"use client";

import { useState } from "react";
import { Check, Copy, Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { nav, profile, socials } from "@/lib/data";
import { Magnetic, Pop, SplitReveal } from "./motion-primitives";

function SocialIcon({ icon }: { icon: (typeof socials)[number]["icon"] }) {
  const cls = "h-[19px] w-[19px]";
  switch (icon) {
    case "github":
      return <Github className={cls} aria-hidden="true" />;
    case "linkedin":
      return <Linkedin className={cls} aria-hidden="true" />;
    case "instagram":
      return <Instagram className={cls} aria-hidden="true" />;
    case "whatsapp":
      return <MessageCircle className={cls} aria-hidden="true" />;
    default:
      return <Mail className={cls} aria-hidden="true" />;
  }
}

/**
 * Contact closer — live pulse dot, giant "Let's build.", email pill with a
 * copy-to-clipboard button, and circular social pillows.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — silently ignore
    }
  };

  return (
    <section
      id="contact"
      data-dock-night
      aria-label="Contact"
      className="band scroll-mt-16 bg-night text-cream"
    >
      <div className="wrap flex flex-col items-center text-center">
        <p className="t-micro flex items-center gap-2.5 text-fog">
          <span className="relative inline-flex h-2 w-2">
            <span className="live-ring absolute inset-0 rounded-full border border-grass" />
            <span className="h-2 w-2 rounded-full bg-grass" aria-hidden="true" />
          </span>
          {profile.enquiryLine}
        </p>

        <h2 className="t-display mt-8">
          <SplitReveal text="Let’s build." />
        </h2>
        <svg
          viewBox="0 0 240 26"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="none"
          className="mt-5 h-[18px] w-[clamp(260px,52vw,520px)]"
        >
          <path
            d="M6 16 C 26 4, 44 22, 64 13 C 84 4, 100 22, 120 13 C 140 4, 156 22, 176 13 C 196 4, 214 20, 234 11"
            stroke="var(--color-grass)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className="pill pillow rounded-full py-3.5"
            >
              {profile.email}
              <span className="h-2 w-2 rounded-full bg-sky" aria-hidden="true" />
            </a>
          </Magnetic>
          <button
            type="button"
            onClick={copyEmail}
            aria-label="Copy email address"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-night-soft text-cream transition-transform duration-300 hover:-translate-y-0.5"
          >
            {copied ? (
              <Check size={18} strokeWidth={1.5} className="text-grass" aria-hidden="true" />
            ) : (
              <Copy size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
          <span aria-live="polite" className="t-micro text-grass">
            {copied ? "Copied" : ""}
          </span>
        </div>

        <ul
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
          role="list"
          aria-label="Profiles"
        >
          {socials.map((s, i) => (
            <li key={s.label}>
              <Pop order={i}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="pillow flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-1"
                >
                  <SocialIcon icon={s.icon} />
                </a>
              </Pop>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Footer — night → sun hand-drawn wave, then the sunny footer strip.
 */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer aria-label="Footer" className="bg-night">
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="-mb-px block h-[clamp(40px,6vw,90px)] w-full"
      >
        <path
          d="M0 90 V56 Q30 18 66 44 Q96 62 132 38 Q168 12 208 40 Q244 64 284 38 Q320 10 360 36 Q398 60 440 34 Q478 10 520 38 Q556 62 600 36 Q640 8 684 38 Q720 62 760 36 Q800 10 844 40 Q880 64 920 38 Q958 12 1000 40 Q1040 64 1080 36 Q1118 10 1160 40 Q1200 62 1240 36 Q1280 10 1324 40 Q1360 62 1400 40 Q1420 30 1440 44 V90 Z"
          fill="var(--color-sun)"
        />
      </svg>
      <div className="bg-sun pt-10 pb-[max(28px,env(safe-area-inset-bottom))] text-ink">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
          <Pop order={0} className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-white">
              <span className="h-4 w-4 rounded-full bg-grass" aria-hidden="true" />
            </span>
            <span className="t-label">{profile.name}</span>
          </Pop>
          <Pop order={1} className="inline-flex">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2" role="list">
              {nav.slice(0, 3).map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="u-link t-sm">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Pop>
          <Pop order={2} className="inline-flex">
            <p className="t-micro tnum text-ink/70">
              © {year} {profile.name} · {profile.location}
            </p>
          </Pop>
        </div>
      </div>
    </footer>
  );
}
