"use client";

import { useLang } from "./lang-provider";

const BASE = "flex items-center justify-center rounded-full font-outfit text-sm leading-none";

/* English ⇄ Arabic switch. Shows the language you will switch TO ("ع" in English, "EN" in Arabic). */
export function LangToggle({ className = "", variant = "page" }: { className?: string; variant?: "page" | "pill" | "mobile" }) {
  const { lang, setLang } = useLang();
  const ar = lang === "ar";
  const style =
    variant === "pill"
      ? "relative h-full min-w-9 overflow-hidden bg-white/[0.035] border border-white/[0.09] px-3 py-1.5 text-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.09),inset_0_-1px_0_rgba(0,0,0,0.55)] transition-all duration-300 hover:bg-white/[0.07] hover:text-white cursor-pointer"
      : variant === "mobile"
        ? "relative z-30 w-8 h-8 bg-neutral-200/50 dark:bg-white/10 text-neutral-600 dark:text-white hover:bg-neutral-300/50 dark:hover:bg-white/20 transition-all duration-300"
        : "size-8 border border-black/10 bg-black/5 text-neutral-800 transition-all duration-300 hover:border-black/25 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:border-white/25 dark:hover:text-white";
  return (
    <button
      type="button"
      aria-label={ar ? "التبديل إلى الإنجليزية" : "Switch to Arabic"}
      onClick={(e) => {
        e.stopPropagation();
        setLang(ar ? "en" : "ar");
      }}
      className={`${BASE} ${style} ${className}`}
    >
      {ar ? "EN" : "ع"}
    </button>
  );
}
