"use client";

import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/*  GooeyBlob — WebGL metaball shader (simplex-noise silhouette with   */
/*  YIQ hue shifting), same look as the footer blob on parthh.in.      */
/* ------------------------------------------------------------------ */

const VERT = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform float iTime;
uniform vec2 iResolution;
uniform float hover;
uniform vec3 backgroundColor;
varying vec2 vUv;

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
  p3 += dot(p3, p3.yxz + 19.19);
  return -1.0 + 2.0 * fract(vec3(p3.x + p3.y, p3.x + p3.z, p3.y + p3.z) * p3.zyx);
}

float snoise3(vec3 p) {
  const float K1 = 0.333333333;
  const float K2 = 0.166666667;
  vec3 i = floor(p + (p.x + p.y + p.z) * K1);
  vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);
  vec3 e = step(vec3(0.0), d0 - d0.yzx);
  vec3 i1 = e * (1.0 - e.zxy);
  vec3 i2 = 1.0 - e.zxy * (1.0 - e);
  vec3 d1 = d0 - (i1 - K2);
  vec3 d2 = d0 - (i2 - K1);
  vec3 d3 = d0 - 0.5;
  vec4 h = max(0.6 - vec4(dot(d0, d0), dot(d1, d1), dot(d2, d2), dot(d3, d3)), 0.0);
  vec4 n = h * h * h * h * vec4(dot(d0, hash33(i)), dot(d1, hash33(i + i1)), dot(d2, hash33(i + i2)), dot(d3, hash33(i + 1.0)));
  return dot(vec4(31.316), n);
}

vec4 drawBlob(vec2 uv) {
  float time = iTime * 0.35;
  vec2 n = vec2(snoise3(vec3(uv * 2.2, time)), snoise3(vec3(uv * 2.2 + 100.0, time)));
  float d = length(uv + n * 0.16);
  float radius = 0.86 + hover * 0.02;
  float alpha = smoothstep(radius, radius - 0.18, d);
  // aurora palette across the blob
  vec3 colA = vec3(1.0, 0.30, 0.24);   // chili red
  vec3 colB = vec3(0.45, 0.28, 1.0);   // violet
  vec3 colC = vec3(0.05, 0.55, 1.0);   // azure
  vec3 col = mix(colA, colB, smoothstep(0.0, 0.6, uv.y + 0.5));
  col = mix(col, colC, smoothstep(0.4, 1.0, uv.x + 0.5 + sin(time) * 0.12));
  float shade = smoothstep(radius, radius - 0.28, d);
  col *= 0.72 + shade * 0.5;
  return vec4(col, alpha);
}

void main() {
  vec2 uv = (vUv - 0.5) * 2.0;
  uv.x *= iResolution.x / iResolution.y;
  vec4 blob = drawBlob(uv);
  vec3 color = blob.rgb * blob.a + backgroundColor * (1.0 - blob.a);
  gl_FragColor = vec4(color, blob.a);
}
`;

export function GooeyBlob({
  backgroundColor = "#000000",
  className = "",
}: {
  backgroundColor?: string;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bgRef = useRef(backgroundColor);

  useEffect(() => {
    bgRef.current = backgroundColor;
  }, [backgroundColor]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: true });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error("blob shader error:", gl.getShaderInfoLog(sh));
      }
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error("blob link error:", gl.getProgramInfoLog(prog));
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "position");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "iTime");
    const uRes = gl.getUniformLocation(prog, "iResolution");
    const uHover = gl.getUniformLocation(prog, "hover");
    const uBg = gl.getUniformLocation(prog, "backgroundColor");

    const hexToRgb = (hex: string): [number, number, number] => {
      const h = hex.replace("#", "");
      return [
        parseInt(h.slice(0, 2), 16) / 255,
        parseInt(h.slice(2, 4), 16) / 255,
        parseInt(h.slice(4, 6), 16) / 255,
      ];
    };
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let raf = 0;
    let inView = false;
    let hover = 0;
    let hoverTarget = 0;
    const onEnter = () => (hoverTarget = 1);
    const onLeave = () => (hoverTarget = 0);
    host.addEventListener("mouseenter", onEnter);
    host.addEventListener("mouseleave", onLeave);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const r = host.getBoundingClientRect();
      canvas!.width = Math.max(1, r.width * dpr);
      canvas!.height = Math.max(1, r.height * dpr);
      gl.viewport(0, 0, canvas!.width, canvas!.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const t0 = performance.now();
    const render = () => {
      if (!inView || document.visibilityState !== "visible") {
        raf = 0;
        return;
      }
      hover += (hoverTarget - hover) * 0.06;
      const [r, g, b] = hexToRgb(bgRef.current);
      gl.uniform1f(uTime, (performance.now() - t0) / 1000);
      gl.uniform2f(uRes, canvas!.width, canvas!.height);
      gl.uniform1f(uHover, hover);
      gl.uniform3f(uBg, r, g, b);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(render);
    };
    const syncRun = () => {
      if (inView && document.visibilityState === "visible") {
        if (!raf) raf = requestAnimationFrame(render);
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        syncRun();
      },
      { rootMargin: "150px" },
    );
    io.observe(host);
    document.addEventListener("visibilitychange", syncRun);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", syncRun);
      ro.disconnect();
      host.removeEventListener("mouseenter", onEnter);
      host.removeEventListener("mouseleave", onLeave);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <div ref={hostRef} className={`w-full h-full ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
