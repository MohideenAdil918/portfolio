"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SCREEN_WIDTHS, imgSrcSet } from "@/lib/designs";
import { ScreenMock, type ScreenType } from "./screen-mock";

/* ------------------------------------------------------------------ */
/*  PhoneMock — the CSS-drawn phone frame used across the site:        */
/*  brushed-metal body gradient, side buttons, speaker, screen.        */
/* ------------------------------------------------------------------ */

export function PhoneMock({
  screen = "dashboard",
  accent = "#3b82f6",
  className = "",
  compact = false,
  hover = true,
  image,
  imageSizes,
  children,
}: {
  screen?: ScreenType;
  accent?: string;
  className?: string;
  compact?: boolean;
  hover?: boolean;
  /** real screenshot; replaces the drawn screen mock */
  image?: string;
  /** `sizes` hint; when set the screenshot loads its smaller width variants via srcset */
  imageSizes?: string;
  /** live content (e.g. an iframe); replaces the screenshot and drawn mock */
  children?: ReactNode;
}) {
  const reduced = useReducedMotion();
  const iOuter = compact ? "rounded-[14px]" : "rounded-[28px]";
  const iInner = compact ? "rounded-[12px]" : "rounded-[24px]";
  const padding = compact ? "2px" : "3px";
  const sideW = compact ? "w-[2px]" : "w-[3px]";
  const btnW = compact ? "w-[2px]" : "w-[4px]";
  const btnL = compact ? "-left-[1px]" : "-left-[2px]";
  const btnR = compact ? "-right-[1px]" : "-right-[2px]";
  const notchTop = compact ? "top-[5px]" : "top-[10px]";
  const notchH = compact ? "h-[8px]" : "h-[14px]";
  const notchW = compact ? "w-[25%]" : "w-[30%]";

  const inner = (
    <>
      {/* body */}
      <div
        className={`absolute inset-0 ${iOuter}`}
        style={{
          background:
            "linear-gradient(145deg, #5a5a5a 0%, #2a2a2a 20%, #1a1a1a 40%, #3a3a3a 60%, #4a4a4a 80%, #2a2a2a 100%)",
          boxShadow: compact
            ? "inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.5), 0 8px 20px rgba(0,0,0,0.4)"
            : "inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.5), 0 20px 50px rgba(0,0,0,0.5)",
        }}
      />
      {/* side rails */}
      <div
        className={`absolute left-0 top-[10%] bottom-[10%] ${sideW} rounded-l-full`}
        style={{ background: "linear-gradient(180deg, #666 0%, #999 20%, #777 40%, #aaa 60%, #888 80%, #555 100%)" }}
      />
      <div
        className={`absolute right-0 top-[10%] bottom-[10%] ${sideW} rounded-r-full`}
        style={{ background: "linear-gradient(180deg, #555 0%, #888 20%, #666 40%, #999 60%, #777 80%, #666 100%)" }}
      />
      <div
        className={`absolute top-0 left-[15%] right-[15%] ${sideW.replace("w-", "h-")} rounded-t-full`}
        style={{ background: "linear-gradient(90deg, #444 0%, #888 30%, #bbb 50%, #888 70%, #444 100%)" }}
      />
      {/* volume buttons */}
      <div className={`absolute top-[18%] ${btnL} ${btnW} h-[8%] rounded-l-sm`} style={{ background: "linear-gradient(90deg, #777, #333)" }} />
      <div className={`absolute top-[30%] ${btnL} ${btnW} h-[12%] rounded-l-sm`} style={{ background: "linear-gradient(90deg, #777, #333)" }} />
      {!compact && (
        <div className={`absolute top-[45%] ${btnL} ${btnW} h-[12%] rounded-l-sm`} style={{ background: "linear-gradient(90deg, #777, #333)" }} />
      )}
      <div className={`absolute top-[35%] ${btnR} ${btnW} h-[15%] rounded-r-sm`} style={{ background: "linear-gradient(270deg, #777, #333)" }} />

      {/* screen */}
      <div className={`relative w-full h-full overflow-hidden ${iInner} bg-black`} style={{ border: "1px solid rgba(0,0,0,0.8)" }}>
        {children ?? (image ? (
          <img src={image} srcSet={imageSizes ? imgSrcSet(image, SCREEN_WIDTHS) : undefined} sizes={imageSizes} width={562} height={1215} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" draggable={false} />
        ) : (
          <ScreenMock type={screen} accent={accent} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* speaker — left off live demos, whose web build has no status-bar inset for it */}
      {!children && (
        <div
          className={`absolute ${notchTop} left-1/2 -translate-x-1/2 ${notchW} ${notchH} bg-black rounded-full z-20`}
          style={{ boxShadow: "inset 0 1px 2px rgba(0,0,0,0.8)" }}
        />
      )}
    </>
  );

  if (!hover || reduced) {
    return (
      <div className={`relative ${className}`} style={{ padding }}>
        {inner}
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative ${className}`}
      style={{ padding }}
    >
      {inner}
    </motion.div>
  );
}
