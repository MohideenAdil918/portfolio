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
import { FlagIndia, FlagUSA, FlagUK } from "./flags";

const LOCATION_COORDS: Record<string, [number, number]> = {
  india: [28.6139, 77.209],
  usa: [37.7749, -122.4194],
  uk: [51.5074, -0.1278],
};

/* lat/lng -> [phi, theta] exactly as the original chunk does */
const toPhi = (lat: number, lng: number): [number, number] => [
  Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2),
  (lat * Math.PI) / 180,
];

const LABELS: Record<
  string,
  { name: string; Flag: (p: { className?: string }) => React.ReactElement }
> = {
  india: { name: "India", Flag: FlagIndia },
  usa: { name: "USA", Flag: FlagUSA },
  uk: { name: "UK", Flag: FlagUK },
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
  const t = [vx * s0, vy * s0, vz * s0];
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  const c = ct * t[0] + st * t[2];
  const s = st * sp * t[0] + cp * t[1] - ct * sp * t[2];
  const x = (c + 1) / 2;
  const y = (-s + 1) / 2;
  const visible = -st * cp * t[0] + sp * t[1] + ct * cp * t[2] >= 0 || c * c + s * s >= 0.64;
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

  /* measure container */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      widthRef.current = el.offsetWidth;
    };
    window.addEventListener("resize", measure);
    measure();
    return () => window.removeEventListener("resize", measure);
  }, []);

  /* start facing India (matches original) */
  useEffect(() => {
    basePhiRef.current = toPhi(...LOCATION_COORDS.india)[0];
  }, []);

  /* globe render loop */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || widthRef.current === 0) return;

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: widthRef.current * 2,
      height: widthRef.current * 2,
      phi: basePhiRef.current,
      theta: 0.3,
      dark: 1,
      diffuse: 5,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.1, 0.1, 0.1],
      markerColor: [1, 1, 1],
      glowColor: [0.5, 0.5, 0.5],
      markers: Object.entries(LOCATION_COORDS).map(([id, location]) => ({
        location,
        size: 0.04,
        id,
      })),
    });

    let raf = 0;
    const theta = 0.3;
    const loop = () => {
      if (visibleRef.current) {
        const phi = basePhiRef.current + dragOffsetRef.current;
        globe.update({
          phi,
          width: widthRef.current * 2,
          height: widthRef.current * 2,
        });
        /* label tracking */
        for (const [id, coords] of Object.entries(LOCATION_COORDS)) {
          const el = labelRefs.current[id];
          if (!el) continue;
          const p = projectMarker(coords[0], coords[1], phi, theta);
          el.style.left = `${p.x * 100}%`;
          el.style.top = `${p.y * 100}%`;
          el.style.opacity = p.visible ? "1" : "0";
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(
      ([e]) => (visibleRef.current = e.isIntersecting),
      { rootMargin: "100px" },
    );
    io.observe(canvas);
    const vis = () => (visibleRef.current = document.visibilityState === "visible");
    document.addEventListener("visibilitychange", vis);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
      globe.destroy();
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
