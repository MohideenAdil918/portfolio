"use client";

import { useCallback } from "react";
import { Moon, Sun } from "lucide-react";
import { useUi } from "./lang-provider";

/* Theme switch with the circular clip-path reveal from the trigger point,
   matching parthh.in's useThemeTransition (View Transitions API). */
export function useThemeTransition() {
  return useCallback((trigger?: HTMLElement | null) => {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    const next = isDark ? "light" : "dark";

    const apply = () => {
      root.classList.remove("dark", "light");
      root.classList.add(next);
      root.style.colorScheme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduced || !trigger) {
      apply();
      return;
    }

    const rect = trigger.getBoundingClientRect();
    const x = Math.min(window.innerWidth, Math.max(0, rect.left + rect.width / 2));
    const y = Math.min(window.innerHeight, Math.max(0, rect.top + rect.height / 2));
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    root.style.setProperty("--theme-transition-x", `${x}px`);
    root.style.setProperty("--theme-transition-y", `${y}px`);
    root.style.setProperty("--theme-transition-radius", `${radius}px`);
    root.classList.add("theme-transition", "theme-transition-css");

    const t = document.startViewTransition(apply);
    t.finished.finally(() => root.classList.remove("theme-transition", "theme-transition-css"));
  }, []);
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = useThemeTransition();
  const t = useUi();

  return (
    <button
      type="button"
      aria-label={t.toggleTheme}
      onClick={(e) => toggle(e.currentTarget)}
      className={`group relative flex size-8 items-center justify-center rounded-full border border-black/10 bg-black/5 text-neutral-800 transition-all duration-300 hover:border-black/25 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:border-white/25 dark:hover:text-white ${className}`}
    >
      <Sun className="size-4 rotate-0 scale-100 transition-transform duration-500 dark:rotate-90 dark:scale-0" />
      <Moon className="absolute size-4 rotate-90 scale-0 transition-transform duration-500 dark:rotate-0 dark:scale-100" />
    </button>
  );
}
