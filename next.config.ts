import type { NextConfig } from "next";

// Mirrored Code and Chill demos, served from public/<slug>/.
const DEMO_SLUGS = ["arden", "lintel", "myrtel", "strada", "gesso"];

// Demo asset folders (everything except index.html) are served from Cloudflare R2.
const R2 = "https://pub-7c5703d1313e4155a3eb9f4dacdbabc6.r2.dev";
const DEMO_ASSET_DIRS: Record<string, string[]> = {
  arden: ["assets", "photos", "video"],
  strada: ["assets", "photos", "textures"],
  myrtel: ["assets", "fonts", "photos"],
  gesso: ["assets", "photos", "video"],
  lintel: ["assets", "photos"],
};

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    unoptimized: true,
  },
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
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
      afterFiles: DEMO_SLUGS.map((slug) => ({ source: `/${slug}`, destination: `/${slug}/index.html` })),
      fallback: DEMO_SLUGS.map((slug) => ({ source: `/${slug}/:path*`, destination: `/${slug}/index.html` })),
    };
  },
};

export default nextConfig;
