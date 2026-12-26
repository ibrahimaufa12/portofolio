import type { MetadataRoute } from "next";
import { site } from "@/data/site-config";
import { getPublicPosts, getPublicProjects } from "@/lib/content";
import { localePath, locales } from "@/lib/i18n";

function latest(dates: Array<string | null | undefined>, fallback: string): string {
  let best = fallback;
  let bestTime = new Date(fallback).getTime();
  for (const value of dates) {
    if (!value) continue;
    const time = new Date(value).getTime();
    if (!Number.isNaN(time) && time > bestTime) {
      best = value;
      bestTime = time;
    }
  }
  return best;
}

/**
 * Localized sitemap with hreflang alternates, published case studies and blog
 * posts. Dynamic entries use their real updated timestamps.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/+$/, "");
  const [projects, posts] = await Promise.all([
    getPublicProjects("en"),
    getPublicPosts("en"),
  ]);
  const projectDate = latest(projects.map((project) => project.updatedAt), site.contentUpdated);
  const postDate = latest(posts.map((post) => post.updatedAt), site.contentUpdated);

  const pages: {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly" | "yearly";
    lastModified: string;
  }[] = [
    { path: "/", priority: 1, changeFrequency: "monthly", lastModified: site.contentUpdated },
    {
      path: "/case-studies",
      priority: 0.9,
      changeFrequency: "monthly",
      lastModified: projectDate,
    },
    { path: "/work", priority: 0.8, changeFrequency: "monthly", lastModified: projectDate },
    { path: "/services", priority: 0.8, changeFrequency: "monthly", lastModified: site.contentUpdated },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly", lastModified: postDate },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly", lastModified: site.contentUpdated },
    ...projects.map((project) => ({
      path: `/case-studies/${project.slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
      lastModified: project.updatedAt,
    })),
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
      lastModified: post.updatedAt,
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
      lastModified: page.lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages: alternatesFor(page.path) },
    })),
  );
}
