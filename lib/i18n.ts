export const locales = ["en", "id"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Localized URL for a canonical site path.
 * English lives at the root (`/services`) and Indonesian under `/id` (`/id/services`).
 */
export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith("/")) return path;
  if (locale === "en") return path;
  return path === "/" ? "/id" : `/id${path}`;
}

/** Removes an internal `/en` or `/id` prefix from a pathname. */
export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/en" || pathname === "/id") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3) || "/";
  if (pathname.startsWith("/id/")) return pathname.slice(3) || "/";
  return pathname || "/";
}

/** URL of the same page in the other language. */
export function alternateLocalePath(current: Locale, pathname: string): string {
  const canonical = stripLocalePrefix(pathname);
  const other: Locale = current === "en" ? "id" : "en";
  return localePath(other, canonical);
}

/** Replaces `{name}` placeholders in dictionary templates. */
export function fillTemplate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
