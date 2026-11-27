"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { globeLocations } from "@/lib/data";

/* ------------------------------------------------------------------ */
/*  CobeGlobe — WebGL point globe (the same `cobe` library the         */
/*  original uses, v2 API). Auto-rotates; selecting a location spins   */
/*  it to that longitude via an eased catch-up.                        */
/* ------------------------------------------------------------------ */

export function CobeGlobe({
  activeLocation,
  dark,
}: {
  activeLocation: string;
  dark: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetRef = useRef<number | null>(null);
  const sizeRef = useRef(0);

  useEffect(() => {
    const loc = globeLocations.find((l) => l.key === activeLocation);
    targetRef.current = loc
      ? ((-loc.lng * Math.PI) / 180 - Math.PI / 2 + Math.PI) % (2 * Math.PI)
      : null;
  }, [activeLocation]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let phi = 4.2;
    let raf = 0;

    const measure = () => {
      const rect = parent.getBoundingClientRect();
      if (rect.width > 0) sizeRef.current = rect.width;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: sizeRef.current,
      height: sizeRef.current,
      phi,
      theta: 0.25,
      dark: dark ? 1 : 0.1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: dark ? 6 : 4.2,
      baseColor: dark ? [0.3, 0.3, 0.3] : [0.85, 0.85, 0.88],
      markerColor: dark ? [1, 0.35, 0.15] : [0.8, 0.25, 0.1],
      glowColor: dark ? [0.12, 0.12, 0.14] : [0.8, 0.8, 0.85],
      opacity: dark ? 0.9 : 0.95,
      markers: globeLocations.map((l) => ({
        location: [l.lat, l.lng],
        size: 0.06,
      })),
    });

    const loop = () => {
      const target = targetRef.current;
      if (target !== null) {
        let diff = target - phi;
        while (diff > Math.PI) diff -= 2 * Math.PI;
        while (diff < -Math.PI) diff += 2 * Math.PI;
        if (Math.abs(diff) > 0.01) phi += diff * 0.045;
        else targetRef.current = null;
      } else {
        phi += 0.0035;
      }
      globe.update({ phi, width: sizeRef.current, height: sizeRef.current });
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      globe.destroy();
    };
  }, [activeLocation, dark]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: "100%",
        height: "100%",
        maxWidth: "100%",
        aspectRatio: "1",
        contain: "layout paint size",
      }}
    />
  );
}
