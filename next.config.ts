import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();

// Mirrored design demos, served from public/<slug>/.
const DEMO_SLUGS = ["halvard", "dealcrest", "leasora", "velloro", "canvaro", "oakhaus", "aerivo", "convoya", "clinira", "pillora", "hemlo", "rivelle", "padelo", "homora", "trimly", "dentiva", "parcely", "roamly", "brewly", "bitely", "kicksy", "fundly", "nutrio", "examora"];

// Demo asset folders (everything except index.html) are served from Cloudflare R2.
const R2 = "https://cdn.mohideenadil.com";
const DEMO_ASSET_DIRS: Record<string, string[]> = {
  halvard: ["assets", "photos", "video"],
  velloro: ["assets", "photos", "textures"],
  leasora: ["assets", "fonts", "photos"],
  canvaro: ["assets", "photos", "video"],
  dealcrest: ["assets", "photos"],
  clinira: ["assets"],
  convoya: ["assets", "textures"],
  aerivo: ["assets"],
  hemlo: ["assets", "images"],
  pillora: ["assets", "photos", "fonts"],
  rivelle: ["assets", "photos", "video", "textures"],
  oakhaus: ["assets", "photos", "video", "textures"],
  padelo: ["assets", "_expo"],
  homora: ["assets", "_expo"],
  trimly: ["assets", "_expo"],
  dentiva: ["assets", "_expo"],
  parcely: ["assets", "_expo"],
  roamly: ["assets", "_expo"],
  brewly: ["assets", "_expo"],
  bitely: ["assets", "_expo"],
  kicksy: ["assets", "_expo"],
  fundly: ["assets", "_expo"],
  nutrio: ["assets", "_expo"],
  examora: ["assets", "_expo"],
};

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Let the dev server be previewed through a Cloudflare quick tunnel.
  allowedDevOrigins: ["*.trycloudflare.com"],
  async redirects() {
    return Object.entries(DEMO_ASSET_DIRS).flatMap(([slug, dirs]) =>
      dirs.map((dir) => ({
        source: `/${slug}/${dir}/:path*`,
        destination: `${R2}/${slug}/${dir}/:path*`,
        permanent: false,
      })),
    );
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        // Rivelle's shop admin is a second entry page.
        { source: "/rivelle/admin", destination: "/rivelle/admin/index.html" },
        ...DEMO_SLUGS.map((slug) => ({ source: `/${slug}`, destination: `/${slug}/index.html` })),
      ],
      fallback: DEMO_SLUGS.map((slug) => ({ source: `/${slug}/:path*`, destination: `/${slug}/index.html` })),
    };
  },
};

export default nextConfig;
