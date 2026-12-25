import type { NextConfig } from "next";

/**
 * Supabase Storage serves public media from the project's own URL. Hosted
 * projects live on *.supabase.co; self-hosted or local Supabase instances use
 * their configured origin, so add that origin when it is known at config load.
 */
function supabaseImagePatterns(): NonNullable<NonNullable<NextConfig["images"]>["remotePatterns"]> {
  const patterns: NonNullable<NonNullable<NextConfig["images"]>["remotePatterns"]> = [
    { protocol: "https", hostname: "**.supabase.co", pathname: "/**" },
  ];
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (raw) {
    try {
      const url = new URL(raw);
      if (url.protocol === "https:" || url.protocol === "http:") {
        patterns.push({
          protocol: url.protocol === "https:" ? "https" : "http",
          hostname: url.hostname,
          port: url.port,
          pathname: "/**",
        });
      }
    } catch {
      /* Ignore malformed URLs; the hosted pattern above still applies. */
    }
  }
  return patterns;
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    remotePatterns: supabaseImagePatterns(),
  },
  partialPrefetching: true,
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
