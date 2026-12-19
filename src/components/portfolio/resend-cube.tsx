"use client";

/* ==========================================================================
 *  ResendCube — 1:1 rebuild of parthh.in's lazy-loaded ResendCube chunk:
 *  a 3x3x3 grid of rounded metallic tiles (ExtrudeGeometry with bevel,
 *  MeshStandardMaterial black metalness 1 / roughness 0.01), two
 *  RectAreaLights, slow tri-axis auto-rotation, pointer-drag quaternion
 *  control, and a bloom post pass (luminanceThreshold 0.9, intensity 0.8,
 *  radius 0.1) that makes the bevel highlights glow — plus the diagonal
 *  white light-streak backdrop behind the canvas. Pauses off-screen and
 *  self-recovers from WebGL context loss (5 retries / 10s, like the
 *  original watchdog).
 * ========================================================================== */

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";

/* exact rounded-plate geometry from the original (en(1, 1, 1, 0.09, 16)) */
function roundedTileGeometry(
  width: number,
  height: number,
  depth: number,
  radius: number,
  segments: number,
) {
  const shape = new THREE.Shape();
  const eps = 1e-5;
  const r = radius - eps;
  shape.absarc(eps, eps, eps, -Math.PI / 2, -Math.PI, true);
  shape.absarc(eps, height - r * 2, eps, Math.PI, Math.PI / 2, true);
  shape.absarc(width - r * 2, height - r * 2, eps, Math.PI / 2, 0, true);
  shape.absarc(width - r * 2, eps, eps, 0, -Math.PI / 2, true);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: depth - radius * 2,
    bevelEnabled: true,
    bevelSegments: segments * 2,
    steps: 1,
    bevelSize: r,
    bevelThickness: radius,
    curveSegments: segments,
  });
  geo.center();
  return geo;
}

function CubeLayer({
  layerIndex,
  offset,
  geometry,
  material,
}: {
  layerIndex: number;
  offset: number;
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
}) {
  const positions = useMemo(() => {
    const out: [number, number, number][] = [];
    for (let r = 0; r < 3; r++)
      for (let i = 0; i < 3; i++)
        out.push([
          (layerIndex - offset) * 1.03,
          (r - offset) * 1.03,
          (i - offset) * 1.03,
        ]);
    return out;
  }, [layerIndex, offset]);
  return (
    <object3D>
      {positions.map((p, i) => (
        <mesh key={i} geometry={geometry} material={material} position={p} />
      ))}
    </object3D>
  );
}

function CubeMesh({
  containerRef,
  isAnimated,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  isAnimated: boolean;
}) {
  const dragGroup = useRef<THREE.Object3D>(null);
  const spinGroup = useRef<THREE.Object3D>(null);

  const geometry = useMemo(() => roundedTileGeometry(1, 1, 1, 0.09, 8), []);
  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ color: 0, metalness: 1, roughness: 0.01 }),
    [],
  );
  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(() => {
    if (isAnimated && spinGroup.current) {
      spinGroup.current.rotation.x += 0.004;
      spinGroup.current.rotation.y += 0.004;
      spinGroup.current.rotation.z += 0.004;
    }
  });

  /* pointer-drag: quaternion premultiply (same feel as the original) */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let dragging = false;
    let last = { x: 0, y: 0 };
    const down = (e: PointerEvent) => {
      dragging = true;
      last = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
    };
    const up = (e: PointerEvent) => {
      dragging = false;
      el.releasePointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging || !dragGroup.current) return;
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      const q = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(dy * 0.01, dx * 0.01, 0, "XYZ"),
      );
      dragGroup.current.quaternion.multiplyQuaternions(q, dragGroup.current.quaternion);
      last = { x: e.clientX, y: e.clientY };
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointercancel", up);
    };
  }, [containerRef]);

  return (
    <object3D ref={dragGroup}>
      <object3D ref={spinGroup}>
        {[0, 1, 2].map((layer) => (
          <CubeLayer
            key={layer}
            layerIndex={layer}
            offset={1}
            geometry={geometry}
            material={material}
          />
        ))}
      </object3D>
    </object3D>
  );
}

function Scene({
  containerRef,
  isAnimated,
  bloomEnabled,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  isAnimated: boolean;
  bloomEnabled: boolean;
}) {
  return (
    <>
      <rectAreaLight
        intensity={100}
        width={20}
        height={20}
        position={[10, 15, 0]}
        rotation={[Math.PI * 1.5, Math.PI / 4, 0]}
      />
      <rectAreaLight
        intensity={5}
        width={20}
        height={20}
        position={[0, -20, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <CubeMesh containerRef={containerRef} isAnimated={isAnimated} />
      {bloomEnabled && (
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.9}
            luminanceSmoothing={0.7}
            intensity={0.8}
            radius={0.1}
          />
        </EffectComposer>
      )}
    </>
  );
}

export function ResendCube() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [bloomEnabled, setBloomEnabled] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const failCount = useRef(0);
  const lostAtRef = useRef(0);

  /* pause when off-screen or tab hidden */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let inView = false;
    const sync = () => setVisible(inView && document.visibilityState === "visible");
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        sync();
      },
      { rootMargin: "100px" },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  /* context-loss listener (replaces polling setInterval) */
  useEffect(() => {
    const canvas = containerRef.current?.querySelector("canvas");
    if (!canvas) return;
    const onLost = (e: Event) => {
      e.preventDefault();
      const now = Date.now();
      if (failCount.current >= 5 || (lostAtRef.current !== 0 && now - lostAtRef.current < 10000)) return;
      failCount.current += 1;
      lostAtRef.current = now;
      setRetryKey((k) => k + 1);
    };
    canvas.addEventListener("webglcontextlost", onLost);
    return () => canvas.removeEventListener("webglcontextlost", onLost);
  }, [retryKey]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full"
      style={{ touchAction: "none", pointerEvents: "auto" }}
    >
      {/* diagonal light streak backdrop */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[50deg] pointer-events-none"
        style={{ width: "140%", height: "180px", filter: "blur(40px)", zIndex: 0 }}
      >
        <div
          className="w-full h-full opacity-30 dark:opacity-40"
          style={{
            background: "white",
            maskImage: "linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,1))",
            WebkitMaskImage: "linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,1))",
            mixBlendMode: "screen",
          }}
        />
      </div>
      <Canvas
        key={retryKey}
        camera={{ position: [0, 0, 5.5], fov: 75, near: 0.1, far: 1000 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
        }}
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "demand"}
        style={{
          width: "100%",
          height: "100%",
          background: "transparent",
          position: "relative",
          zIndex: 1,
        }}
        onCreated={({ gl }) => {
          RectAreaLightUniformsLib.init();
          setBloomEnabled(!gl.getContext().isContextLost());
        }}
      >
        <Scene
          containerRef={containerRef}
          isAnimated={visible}
          bloomEnabled={bloomEnabled}
        />
      </Canvas>
    </div>
  );
}
