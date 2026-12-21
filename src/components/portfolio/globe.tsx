"use client";

/* ==========================================================================
 *  CobeGlobe — 1:1 port of parthh.in's CobeGlobe chunk:
 *  same cobe config (dark 1, diffuse 5, 16000 samples, brightness 6,
 *  baseColor [0.1,0.1,0.1], white markers size 0.04, grey glow), drag-to-spin
 *  with velocity fling (spring 30/40/1), eased 1.5s fly-to on location
 *  change, and floating country labels pinned above each marker — positions
 *  computed with the same spherical projection the original feeds into CSS
 *  anchor positioning.
 * ========================================================================== */

import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { animate, useMotionValue, useVelocity } from "framer-motion";
import { globeLocations } from "@/lib/data";
import { FlagIndia, FlagUAE } from "./flags";

const LOCATION_COORDS: Record<string, [number, number]> = Object.fromEntries(
  globeLocations.map((loc) => [loc.key, [loc.lat, loc.lng] as [number, number]]),
);

/* lat/lng -> [phi, theta] exactly as the original chunk does */
const toPhi = (lat: number, lng: number): [number, number] => [
  Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2),
  (lat * Math.PI) / 180,
];

const GLOW_DARK: [number, number, number] = [0.5, 0.5, 0.5];
const GLOW_LIGHT: [number, number, number] = [0.96, 0.96, 0.96];
const glowForTheme = () =>
  document.documentElement.classList.contains("dark") ? GLOW_DARK : GLOW_LIGHT;

const LABELS: Record<
  string,
  { name: string; Flag: (p: { className?: string }) => React.ReactElement }
> = {
  india: { name: "India", Flag: FlagIndia },
  uae: { name: "UAE", Flag: FlagUAE },
};

/* exact port of cobe v2's marker projection (functions U / O / W):
   sphere radius 0.8, markerElevation 0.05, aspect-1 canvas, scale 1 */
const COBE_RADIUS = 0.8;
const MARKER_ELEVATION = 0.05;

function toVec(lat: number, lng: number): [number, number, number] {
  const r = (lat * Math.PI) / 180;
  const a = (lng * Math.PI) / 180 - Math.PI;
  const o = Math.cos(r);
  return [-o * Math.cos(a), Math.sin(r), o * Math.sin(a)];
}

function projectMarker(lat: number, lng: number, phi: number, theta: number) {
  const s0 = COBE_RADIUS + MARKER_ELEVATION;
  const [vx, vy, vz] = toVec(lat, lng);
  const v0 = vx * s0;
  const v1 = vy * s0;
  const v2 = vz * s0;
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  /* Cobe v2 re(v) (phi rotation around Y) followed by oe(t) (theta tilt around X) */
  const t0 = cp * v0 + sp * v2;
  const t1 = v1;
  const t2 = cp * v2 - sp * v0;
  const xRot = t0;
  const yTilt = ct * t1 - st * t2;
  const x = (xRot + 1) / 2;
  const y = (-yTilt + 1) / 2;
  const visible = st * t1 + ct * t2 >= 0 || Math.hypot(xRot, yTilt) >= COBE_RADIUS;
  return { x, y, visible };
}

export function CobeGlobe({ activeLocation }: { activeLocation: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const widthRef = useRef(0);
  const basePhiRef = useRef(0);
  const dragOffsetRef = useRef(0);
  const draggingRef = useRef(false);
  const dragStartClientRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const visibleRef = useRef(true);
  const labelRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const pointerX = useMotionValue(0);
  const pointerVelocity = useVelocity(pointerX);

  /* start facing UAE */
  useEffect(() => {
    basePhiRef.current = toPhi(...LOCATION_COORDS.uae)[0];
  }, []);

  /* globe render loop (initializes once container has non-zero width, tracks resize) */
  useEffect(() => {
    const el = containerRef.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;

    let globe: ReturnType<typeof createGlobe> | null = null;
    let raf = 0;
    let isIntersecting = true;
    const theta = 0.3;
    /* lighter globe on small screens: fewer land samples, lower DPR */
    const small = window.matchMedia("(max-width: 767px)").matches;
    let lastKey = "";
    const glowRef = { current: glowForTheme() };
    const mo = new MutationObserver(() => {
      glowRef.current = glowForTheme();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const ensureGlobe = () => {
      const w = el.offsetWidth;
      widthRef.current = w;
      if (w > 0 && !globe) {
        globe = createGlobe(canvas, {
          devicePixelRatio: Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2),
          width: w * 2,
          height: w * 2,
          phi: basePhiRef.current,
          theta,
          dark: 1,
          diffuse: 5,
          mapSamples: small ? 9000 : 16000,
          mapBrightness: 6,
          baseColor: [0.1, 0.1, 0.1],
          markerColor: [1, 1, 1],
          glowColor: glowForTheme(),
          markers: Object.entries(LOCATION_COORDS).map(([id, location]) => ({
            location,
            size: 0.04,
            id,
          })),
        });
      }
    };

    const loop = () => {
      if (!visibleRef.current) {
        raf = 0;
        return;
      }
      ensureGlobe();
      if (globe && widthRef.current > 0) {
        const phi = basePhiRef.current + dragOffsetRef.current;
        /* idle globe: skip redraw + label writes when nothing changed */
        const g = glowRef.current;
        const key = `${phi}|${widthRef.current}|${g[0]}`;
        if (key === lastKey) {
          raf = requestAnimationFrame(loop);
          return;
        }
        lastKey = key;
        globe.update({
          phi,
          width: widthRef.current * 2,
          height: widthRef.current * 2,
          glowColor: glowRef.current,
        });
        /* label tracking */
        for (const [id, coords] of Object.entries(LOCATION_COORDS)) {
          const elLabel = labelRefs.current[id];
          if (!elLabel) continue;
          const p = projectMarker(coords[0], coords[1], phi, theta);
          elLabel.style.left = `${p.x * 100}%`;
          elLabel.style.top = `${p.y * 100}%`;
          elLabel.style.opacity = p.visible ? "1" : "0";
        }
      }
      raf = requestAnimationFrame(loop);
    };

    const syncRaf = () => {
      visibleRef.current = isIntersecting && document.visibilityState === "visible";
      if (visibleRef.current && !raf) {
        raf = requestAnimationFrame(loop);
      } else if (!visibleRef.current && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const ro = new ResizeObserver(() => {
      widthRef.current = el.offsetWidth;
      ensureGlobe();
    });
    ro.observe(el);

    const io = new IntersectionObserver(
      ([e]) => {
        isIntersecting = e.isIntersecting;
        syncRaf();
      },
      { rootMargin: "150px" },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", syncRaf);
    syncRaf();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncRaf);
      globe?.destroy();
    };
  }, []);

  /* fly to the selected location (1.5s, ease [0.4,0,0.2,1]) */
  useEffect(() => {
    const coords = LOCATION_COORDS[activeLocation];
    if (!coords) return;
    const [targetPhi] = toPhi(...coords);
    const controls = animate(basePhiRef.current, targetPhi, {
      duration: 1.5,
      ease: [0.4, 0, 0.2, 1],
      onUpdate: (v) => {
        basePhiRef.current = v;
      },
    });
    return () => controls.stop();
  }, [activeLocation]);

  /* settle drag offset into base phi */
  const settle = () => {
    basePhiRef.current += dragOffsetRef.current;
    dragOffsetRef.current = 0;
  };

  const fling = (velocityPxPerSec: number) => {
    const delta = velocityPxPerSec / 200;
    if (Math.abs(delta) <= 0.05) return;
    animate(dragOffsetRef.current, dragOffsetRef.current + delta, {
      type: "spring",
      stiffness: 30,
      damping: 40,
      mass: 1,
      velocity: velocityPxPerSec / 200,
      onUpdate: (v) => {
        dragOffsetRef.current = v;
      },
      onComplete: settle,
    });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    draggingRef.current = true;
    dragStartClientRef.current = e.clientX;
    dragStartOffsetRef.current = dragOffsetRef.current;
    pointerX.set(e.clientX);
    if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current) return;
    dragOffsetRef.current =
      dragStartOffsetRef.current + (e.clientX - dragStartClientRef.current) / 100;
    pointerX.set(e.clientX);
  };

  const endDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (canvasRef.current) canvasRef.current.style.cursor = "grab";
    const v = pointerVelocity.get();
    if (Math.abs(v / 200) > 0.05) fling(v);
    else settle();
  };

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {Object.entries(LABELS).map(([id, { name, Flag }]) => (
        <span
          key={id}
          ref={(el) => {
            labelRefs.current[id] = el;
          }}
          className="pointer-events-none select-none absolute flex items-center gap-1 -translate-x-1/2 -translate-y-[calc(100%+5px)]"
          style={
            {
              left: "50%",
              top: "50%",
              opacity: 0,
              transition: "opacity 0.25s",
              zIndex: 20,
              fontSize: "9px",
              fontFamily: "ui-monospace, monospace",
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: "#fff",
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "4px",
              padding: "2px 5px",
              whiteSpace: "nowrap",
              backdropFilter: "blur(4px)",
            } as React.CSSProperties
          }
        >
          <Flag className="w-3 h-[9px] rounded-[2px] shrink-0" />
          {name}
        </span>
      ))}
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ contain: "layout paint size", cursor: "grab" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      />
    </div>
  );
}
