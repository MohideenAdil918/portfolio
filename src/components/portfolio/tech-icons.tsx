"use client";

/**
 * Brand glyphs for the skill chips, sourced from simple-icons (CC0 data).
 * Icons missing from the set fall back to a colored dot in the chip.
 */
import {
  siReact,
  siNextdotjs,
  siTypescript,
  siTailwindcss,
  siFramer,
  siThreedotjs,
  siNodedotjs,
  siExpress,
  siFastapi,
  siPostgresql,
  siMongodb,
  siPrisma,
  siRedis,
  siLangchain,
  siGooglegemini,
  siAnthropic,
  siZod,
  siFlutter,
  siDocker,
  siGit,
  siGithub,
  siVercel,
  siLinux,
  siGsap,
  siStripe,
  siFirebase,
  siCloudinary,
  siChartdotjs,
} from "simple-icons";

export interface TechIcon {
  path: string;
  hex: string;
}

export const techIcons: Record<string, TechIcon> = {
  react: { path: siReact.path, hex: siReact.hex },
  nextjs: { path: siNextdotjs.path, hex: siNextdotjs.hex },
  typescript: { path: siTypescript.path, hex: siTypescript.hex },
  tailwind: { path: siTailwindcss.path, hex: siTailwindcss.hex },
  framer: { path: siFramer.path, hex: siFramer.hex },
  three: { path: siThreedotjs.path, hex: siThreedotjs.hex },
  nodejs: { path: siNodedotjs.path, hex: siNodedotjs.hex },
  express: { path: siExpress.path, hex: siExpress.hex },
  fastapi: { path: siFastapi.path, hex: siFastapi.hex },
  postgres: { path: siPostgresql.path, hex: siPostgresql.hex },
  mongodb: { path: siMongodb.path, hex: siMongodb.hex },
  prisma: { path: siPrisma.path, hex: siPrisma.hex },
  redis: { path: siRedis.path, hex: siRedis.hex },
  langchain: { path: siLangchain.path, hex: siLangchain.hex },
  gemini: { path: siGooglegemini.path, hex: siGooglegemini.hex },
  anthropic: { path: siAnthropic.path, hex: siAnthropic.hex },
  zod: { path: siZod.path, hex: siZod.hex },
  flutter: { path: siFlutter.path, hex: siFlutter.hex },
  docker: { path: siDocker.path, hex: siDocker.hex },
  git: { path: siGit.path, hex: siGit.hex },
  github: { path: siGithub.path, hex: siGithub.hex },
  vercel: { path: siVercel.path, hex: siVercel.hex },
  linux: { path: siLinux.path, hex: siLinux.hex },
  gsap: { path: siGsap.path, hex: siGsap.hex },
  stripe: { path: siStripe.path, hex: siStripe.hex },
  firebase: { path: siFirebase.path, hex: siFirebase.hex },
  cloudinary: { path: siCloudinary.path, hex: siCloudinary.hex },
  charts: { path: siChartdotjs.path, hex: siChartdotjs.hex },
};

/** Map a free-text tag to an icon id. */
export function tagIconId(tag: string): string | undefined {
  const t = tag.toLowerCase();
  if (t.includes("react")) return "react";
  if (t.includes("next")) return "nextjs";
  if (t.includes("typescript")) return "typescript";
  if (t.includes("tailwind")) return "tailwind";
  if (t.includes("framer") || t === "motion") return "framer";
  if (t.includes("three")) return "three";
  if (t.includes("node")) return "nodejs";
  if (t.includes("express")) return "express";
  if (t.includes("fastapi")) return "fastapi";
  if (t.includes("postgres")) return "postgres";
  if (t.includes("mongo")) return "mongodb";
  if (t.includes("prisma")) return "prisma";
  if (t.includes("redis")) return "redis";
  if (t.includes("langchain")) return "langchain";
  if (t.includes("gemini")) return "gemini";
  if (t.includes("stripe")) return "stripe";
  if (t.includes("flutter")) return "flutter";
  if (t.includes("firebase")) return "firebase";
  if (t.includes("cloudinary")) return "cloudinary";
  if (t.includes("chart")) return "charts";
  if (t === "git") return "git";
  if (t.includes("vercel")) return "vercel";
  return undefined;
}

export function TechGlyph({
  icon,
  className = "",
  color,
}: {
  icon?: string;
  className?: string;
  color?: string;
}) {
  const data = icon ? techIcons[icon] : undefined;
  if (!data) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d={data.path} fill={color ?? `#${data.hex}`} />
    </svg>
  );
}
