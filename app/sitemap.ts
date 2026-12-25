import type { MetadataRoute } from "next";
import { site } from "@/data/site-config";
import { getPublicPosts, getPublicProjects } from "@/lib/content";
import { localePath, locales } from "@/lib/i18n";

/**
 * Sitemap with both languages, hreflang alternates and published blog posts.
 * `site.url` must be replaced with the production domain before launch.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/+$/, "");
  const lastModified = site.contentUpdated;
  const [projects, posts] = await Promise.all([
    getPublicProjects("en"),
    getPublicPosts("en"),
  ]);

  const pages: {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly" | "yearly";
  }[] = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/case-studies", priority: 0.9, changeFrequency: "monthly" },
    { path: "/work", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services", priority: 0.8, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    ...projects.map((project) => ({
      path: `/case-studies/${project.slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
    })),
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
    })),
  ];

  function alternatesFor(path: string) {
    return {
      en: `${base}${localePath("en", path)}`,
      id: `${base}${localePath("id", path)}`,
      "x-default": `${base}${localePath("en", path)}`,
    };
  }

  return pages.flatMap((page) =>
    locales.map((locale) => ({
      url: `${base}${localePath(locale, page.path)}`,
      lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages: alternatesFor(page.path) },
    })),
  );
}
