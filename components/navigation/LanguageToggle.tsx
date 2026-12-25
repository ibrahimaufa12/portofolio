"use client";

import Link from "next/link";
import { Languages } from "lucide-react";
import { alternateLocalePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type LanguageToggleProps = {
  locale: Locale;
  /** Two-letter label of the target language, e.g. "ID" or "EN". */
  label: string;
  ariaLabel: string;
  /** "light" for fixed charcoal surfaces (mobile menu). */
  tone?: "dark" | "light";
  className?: string;
  /** Current pathname (or null in the static fallback, which links to the locale root). */
  pathname: string | null;
};

/** Links to the same page in the other language (EN at root, ID under /id). */
export function LanguageToggle({
  locale,
  label,
  ariaLabel,
  tone = "dark",
  className,
  pathname,
}: LanguageToggleProps) {
  const href = alternateLocalePath(locale, pathname || "/");

  return (
    <Link
      href={href}
      hrefLang={locale === "en" ? "id" : "en"}
      lang={locale === "en" ? "id" : "en"}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-300",
        tone === "light"
          ? "border-ivory/20 text-ivory hover:border-lime hover:text-lime"
          : "border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-paper",
        className,
      )}
    >
      <Languages aria-hidden="true" className="size-4" strokeWidth={1.75} />
      {label}
    </Link>
  );
}
