import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Cloudflare R2 bucket "portfolio-designs": static assets are served from here, not public/. */
export const ASSET_BASE = "https://pub-7c5703d1313e4155a3eb9f4dacdbabc6.r2.dev"

/** R2 URL for a path relative to the old public/ folder, e.g. asset("/icons/x.svg"). */
export function asset(path: string) {
  return `${ASSET_BASE}${encodeURI(path.startsWith("/") ? path : `/${path}`)}`
}
