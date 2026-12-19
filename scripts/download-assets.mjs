import fs from "node:fs/promises";
import path from "node:path";

const BASE = "https://parthh.in";
const PUBLIC_DIR = path.resolve(process.cwd(), "public");

const ASSETS = [
  "/favicon.svg",
  "/manifest.webmanifest",
  "/star.svg",
  "/og/og-image.png",
  "/fonts/Outfit-VariableFont_wght.ttf",
  "/fonts/clash%20display/ClashDisplay-Variable.ttf",
  "/logos/updated/PS-WhiteBg-Circle.svg",
  "/logos/updated/PS-transparent-darkmode.svg",
  "/images/wensity-wordmark.svg",
  "/images/mobile_cube.jpeg",
  "/images/my-image/Main-Avatar.jpeg",
  "/images/skills/steel-flower.webp",
  "/images/webp/CODE.webp",
  "/images/webp/EAT.webp",
  "/images/webp/TRAVEL.webp",
  "/images/testimonials/Awdhesh.png",
  "/images/testimonials/akshit.jpg",
  "/images/testimonials/armaan.jpg",
  "/images/testimonials/gaurav.png",
  "/images/testimonials/gulshan.png",
  "/images/testimonials/shashank.png",
  "/images/testimonials/yuvika.png",
  "/images/projects/1Portfolio.png",
  "/images/projects/Project Images/1runeai.png",
  "/images/projects/Project Images/runecareer.png",
  "/images/projects/Project Images/runehub.png",
  "/images/projects/Project Images/runemain.png",
  "/images/projects/Project Images/wensityui.webp",
  "/images/projects/Project Images/Mobile/Mobile_Porto1.PNG",
  "/images/projects/Project Images/Mobile/Mobile_Porto2.png",
  "/images/projects/Project Images/Mobile/Mobile_RuneAI1.PNG",
  "/images/projects/Project Images/Mobile/Mobile_RuneAI2.PNG",
  "/images/projects/Project Images/Mobile/Mobile_Wensity1.webp",
  "/images/projects/Project Images/Mobile/Mobile_Wensity2.webp",
  "/images/projects/Project Images/Updated/Rune1.PNG",
  "/images/projects/Project Images/Updated/Rune2.PNG",
  "/images/projects/Project Images/Updated/RuneCareer1.PNG",
  "/images/projects/Project Images/Updated/RuneCareer2.PNG",
  "/images/projects/Project Images/Updated/RuneHub1.PNG",
  "/images/projects/Project Images/Updated/RuneHub2.PNG",
  "/images/projects/Project Images/Updated/RuneLearn1.PNG",
  "/icons/Amazon Web Services_dark.svg",
  "/icons/Amazon Web Services_light.svg",
  "/icons/Clerk_dark.svg",
  "/icons/Clerk_light.svg",
  "/icons/ESLint_dark.svg",
  "/icons/ESLint_light.svg",
  "/icons/Express.js_dark.svg",
  "/icons/Express.js_light.svg",
  "/icons/GitHub_dark.svg",
  "/icons/GitHub_light.svg",
  "/icons/MongoDB_dark.svg",
  "/icons/MongoDB_light.svg",
  "/icons/Motion_dark.svg",
  "/icons/Motion_light.svg",
  "/icons/Pnpm_dark.svg",
  "/icons/Pnpm_light.svg",
  "/icons/Prisma_dark.svg",
  "/icons/Prisma_light.svg",
  "/icons/React_dark.svg",
  "/icons/React_light.svg",
  "/icons/RuneLogo.svg",
  "/icons/Sanity_dark.svg",
  "/icons/Sanity_light.svg",
  "/icons/Vercel_dark.svg",
  "/icons/Vercel_light.svg",
  "/icons/algolia.svg",
  "/icons/appwrite.svg",
  "/icons/bun.svg",
  "/icons/chartjs.svg",
  "/icons/contentful.svg",
  "/icons/docker.svg",
  "/icons/emerald.svg",
  "/icons/expo.svg",
  "/icons/framer_dark.svg",
  "/icons/framer_light.svg",
  "/icons/git.svg",
  "/icons/gsap.svg",
  "/icons/langgraph.svg",
  "/icons/linux.svg",
  "/icons/nextjs_icon_dark.svg",
  "/icons/nodejs.svg",
  "/icons/postgresql.svg",
  "/icons/tailwindcss.svg",
  "/icons/tavily.svg",
  "/icons/typescript.svg",
  "/icons/zod.svg",
  "/icons/zustand-original.svg",
];

async function downloadOne(assetPath) {
  const decoded = decodeURIComponent(assetPath);
  const urlPath = assetPath.split("/").map((seg) => encodeURIComponent(decodeURIComponent(seg))).join("/");
  const url = `${BASE}${urlPath}`;
  const dest = path.join(PUBLIC_DIR, decoded.replace(/^\/+/, ""));
  await fs.mkdir(path.dirname(dest), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText} for ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(dest, buf);
  return { assetPath: decoded, bytes: buf.length };
}

async function main() {
  let ok = 0;
  const failed = [];
  for (let i = 0; i < ASSETS.length; i += 4) {
    const batch = ASSETS.slice(i, i + 4);
    const results = await Promise.allSettled(batch.map(downloadOne));
    for (let j = 0; j < results.length; j++) {
      if (results[j].status === "fulfilled") {
        ok++;
      } else {
        failed.push({ asset: batch[j], error: results[j].reason?.message || String(results[j].reason) });
      }
    }
  }
  console.log(`Downloaded ${ok}/${ASSETS.length} assets.`);
  if (failed.length) {
    console.error("Failed assets:", failed);
    process.exitCode = 1;
  }
}

main();
