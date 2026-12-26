import type { Metadata } from "next";
import { site } from "@/data/site-config";
import { localePath, type Locale } from "@/lib/i18n";

/** Resolves a site-relative or absolute URL against the production origin. */
export function absoluteUrl(path: string): string {
  return new URL(path, `${site.url}/`).toString();
}

/** Serializes JSON-LD safely for inline script tags. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

type PageMetadataInput = {
  locale: Locale;
  /** Canonical English path, e.g. "/services" or "/case-studies/online-store". */
  path: string;
  title: string;
  description: string;
  /** Optional social image path; defaults to the site OG card. */
  image?: string;
  /** Extra fields for article pages (case studies, blog posts). */
  article?: boolean | ArticleMetadata;
  siteName: string;
};

type ArticleMetadata = {
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
};

const DEFAULT_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
};

/** Localized metadata with canonical, hreflang alternates and social cards. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
  article = false,
  siteName,
}: PageMetadataInput): Metadata {
  const enPath = path === "/" ? "/" : path;
  const idPath = localePath("id", path);
  const canonical = localePath(locale, path);
  const images = image
    ? [{ url: image, alt: title }]
    : [{ ...DEFAULT_IMAGE, alt: title }];

  const titleField: Metadata["title"] = path === "/" ? { absolute: title } : title;

  return {
    title: titleField,
    description,
    alternates: {
      canonical,
      languages: {
        en: enPath,
        id: idPath,
        "x-default": enPath,
      },
    },
    openGraph: {
      type: article ? "article" : "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      url: canonical,
      siteName,
      title,
      description,
      images,
      ...(article && typeof article === "object"
        ? {
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: article.authors,
            section: article.section,
            tags: article.tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : ["/og.jpg"],
    },
  };
}
