import type { ImageLoaderProps } from "next/image";

// next/image loader for photos stored in Sanity: Sanity's image CDN resizes the photo and picks a
// modern format (WebP/AVIF) itself, and serves it from a global cache. That avoids the slow first
// request through Next's own image optimiser, which is what made gallery photos lag.
// Safe to use in Client Components (no server-only imports).
export function sanityLoader({ src, width, quality }: ImageLoaderProps): string {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("fit", "max"); // never upscale beyond the original
  url.searchParams.set("auto", "format");
  return url.toString();
}
