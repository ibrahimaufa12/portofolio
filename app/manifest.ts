import type { MetadataRoute } from "next";
import { site } from "@/data/site-config";
import { en } from "@/data/i18n/en";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.mark}`,
    short_name: site.mark,
    description: en.site.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F3F0E8",
    theme_color: "#242729",
    lang: "en",
    dir: "ltr",
    categories: ["portfolio", "business", "technology"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
