import type { CSSProperties } from "react";
import Link from "next/link";
import { site } from "@/data/site-config";
import { localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * IBRAF brand mark — layered isometric "i" traced from `logo.jpeg`.
 * Charcoal/ink layers inherit `currentColor`; the extruded layers use the
 * `--logo-shade` custom property so the mark adapts to light/dark surfaces.
 */
export function LogoMark({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 381 401"
      aria-hidden="true"
      focusable="false"
      className={cn("logo-mark", className)}
      style={style}
    >
      <g className="logo-mark-shade">
        <path d="M127 102 L127 159 L64 196 L64 139 Z" />
        <path d="M137 223 L185 251 L127 283 L79 256 Z" />
        <path d="M248 286 L317 325 L317 399 L184 323 Z" />
      </g>
      <g fill="currentColor">
        <path d="M64 73 L190.5 1 L317 73 L317 140.3 L190.5 68 L64 140.3 Z" />
        <path d="M317 140 L380 176 L380 363 L317 400 Z" />
        <path d="M1 234 L190.5 126 L267 170 L267 237 L190.5 193 L1 300 Z" />
        <path d="M184 251 L249 285 L64 394 L1 358 Z" />
      </g>
    </svg>
  );
}

type LogoProps = {
  /** "light" for fixed charcoal surfaces (footer, mobile menu). */
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
  locale?: Locale;
  ariaLabel?: string;
};

const SHADE_DARK = "[--logo-shade:#E7E8EC] dark:[--logo-shade:rgba(243,240,232,0.32)]";
const SHADE_LIGHT = "[--logo-shade:#C4F36B]";

/** IBRAF brand mark + wordmark. */
export function Logo({ tone = "dark", className, onClick, locale = "en", ariaLabel }: LogoProps) {
  return (
    <Link
      href={localePath(locale, "/")}
      onClick={onClick}
      aria-label={ariaLabel ?? `${site.mark} — ${site.name}, back to home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <LogoMark
        className={cn(
          "h-[2.15rem] w-auto shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5",
          tone === "light" ? cn("text-ivory", SHADE_LIGHT) : cn("text-ink", SHADE_DARK),
        )}
      />
      <span
        className={cn(
          "text-[1.125rem] font-extrabold leading-none tracking-[-0.045em]",
          tone === "light" ? "text-ivory" : "text-ink",
        )}
      >
        {site.mark}
      </span>
    </Link>
  );
}
