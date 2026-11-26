"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, profile } from "@/lib/data";

/**
 * Fixed header. Text color flips between ink (light sections) and cream
 * (night sections) by watching every element marked [data-dock-night].
 */
export function Header() {
  const [onNight, setOnNight] = useState(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const check = () => {
      const probe = 36; // header center line
      const dark = document.querySelectorAll<HTMLElement>("[data-dock-night]");
      let night = false;
      dark.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom >= probe) night = true;
      });
      setOnNight(night);
      setScrolled(window.scrollY > 8);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  // lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-40 transition-colors duration-500"
        style={{ color: onNight ? "var(--color-cream)" : "var(--color-ink)" }}
      >
        <div
          className={`absolute inset-0 -z-10 transition-opacity duration-500 ${
            scrolled && !onNight ? "opacity-100" : "opacity-0"
          } bg-cream/80 backdrop-blur-md`}
          aria-hidden="true"
        />
        <div className="wrap flex h-16 items-center justify-between">
          <a
            href="#top"
            aria-label={`${profile.name} — top of page`}
            className="text-[15px] font-medium uppercase tracking-[0.14em]"
          >
            {profile.name}
          </a>
          <nav aria-label="Site" className="hidden md:block">
            <ul className="flex items-center gap-8" role="list">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.06 }}
                >
                  <a
                    href={item.href}
                    className="text-[13px] font-medium uppercase tracking-[0.12em] opacity-60 transition-opacity duration-300 hover:opacity-100"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center md:hidden"
          >
            <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* mobile menu */}
      <div
        id="site-menu"
        className={`fixed inset-0 z-50 bg-night text-cream transition-opacity duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="wrap flex h-16 items-center justify-between">
          <span className="text-[15px] font-medium uppercase tracking-[0.14em]">
            {profile.name}
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center"
          >
            <X size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Site mobile" className="wrap mt-10">
          <ul role="list" className="flex flex-col">
            {nav.map((item, i) => (
              <li key={item.href} className="border-t border-cream/10 last:border-b">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-5"
                >
                  <span className="t-heading-sm">{item.label}</span>
                  <span className="t-micro text-fog">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap mt-12">
          <p className="t-micro text-fog">{profile.enquiryLine}</p>
          <a href={`mailto:${profile.email}`} className="t-label mt-3 inline-block text-grass">
            {profile.email}
          </a>
        </div>
      </div>
    </>
  );
}
