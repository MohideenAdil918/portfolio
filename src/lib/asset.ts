/** Cloudflare R2 bucket "portfolio-designs": static assets are served from here, not public/. */
export const ASSET_BASE = "https://cdn.mohideenadil.com"

/** R2 URL for a path relative to the old public/ folder, e.g. asset("/icons/x.svg"). */
export function asset(path: string) {
  return `${ASSET_BASE}${encodeURI(path.startsWith("/") ? path : `/${path}`)}`
}
