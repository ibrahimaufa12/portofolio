import { site } from "@/data/site-config";
import { localePath, type Locale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;
export const businessId = `${site.url}/#business`;

type Crumb = { name: string; path: string };

/** Schema.org BreadcrumbList for a localized page. */
export function breadcrumbJsonLd(locale: Locale, items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localePath(locale, item.path)),
    })),
  };
}

type ListItem = { name: string; path: string; image?: string | null };

/** Schema.org CollectionPage + ItemList for work, case studies and blog indexes. */
export function collectionPageJsonLd({
  locale,
  path,
  title,
  description,
  items,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  items: ListItem[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(localePath(locale, path))}#page`,
    url: absoluteUrl(localePath(locale, path)),
    name: title,
    description,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(localePath(locale, item.path)),
        ...(item.image ? { image: absoluteUrl(item.image) } : {}),
      })),
    },
  };
}
