import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  images: {
    // Serve modern formats (AVIF where the browser supports it, then WebP): much smaller than JPEG.
    formats: ["image/avif", "image/webp"],
    // Keep optimised copies for 30 days instead of the short default, so repeat requests are instant.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Project photos come from Sanity's image CDN, limited to this project's images. `search` is left
    // open because cropped photos carry a `?rect=` parameter.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", port: "", pathname: "/images/o3q5f6fi/production/**" }],
  },

  // Long browser caching for the site's own static files (photos, logo, video). The page code itself
  // already gets content-hashed, immutable URLs from Next. If you replace a photo, give it a new file name.
  async headers() {
    const longCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return [
      { source: "/work/:path*", headers: longCache },
      { source: "/brand/:path*", headers: longCache },
      { source: "/about/:path*", headers: longCache },
    ];
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
