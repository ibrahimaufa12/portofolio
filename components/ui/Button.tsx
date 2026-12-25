"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/animations/Magnetic";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "accent"
  | "outline"
  | "light"
  | "ghost"
  | "charcoal"
  | "charcoalOutline";
export type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "group relative inline-flex select-none items-center justify-center whitespace-nowrap rounded-full font-semibold tracking-[-0.01em] transition-[background-color,color,border-color,opacity] duration-300 ease-out disabled:cursor-not-allowed disabled:opacity-60";

const SIZES: Record<ButtonSize, string> = {
  sm: "h-10 gap-2 px-4 text-[0.8125rem]",
  md: "h-12 gap-2.5 px-6 text-[0.9375rem]",
  lg: "h-[3.375rem] gap-3 px-7 text-base",
};

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-ink text-paper hover:bg-accent hover:text-charcoal",
  accent: "bg-accent text-charcoal hover:bg-ink hover:text-paper",
  outline: "border border-ink/15 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper",
  light: "bg-ivory text-charcoal hover:bg-lime",
  ghost: "border border-ivory/20 bg-transparent text-ivory hover:bg-ivory hover:text-charcoal",
  charcoal: "bg-charcoal text-ivory hover:bg-ivory hover:text-charcoal",
  charcoalOutline:
    "border border-charcoal/25 bg-transparent text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(BASE, SIZES[size], VARIANTS[variant], className);
}

function Arrow() {
  return (
    <ArrowUpRight
      aria-hidden="true"
      className="size-[1.15em] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Show the arrow glyph. Defaults to true. */
  icon?: boolean;
  /** Wrap in the magnetic pointer attraction. Defaults to true. */
  magnetic?: boolean;
  prefetch?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
};

/** Pill link that renders a Next `<Link>` for internal routes and `<a>` for external or hash URLs. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  icon = true,
  magnetic = true,
  prefetch,
  onClick,
  "aria-label": ariaLabel,
}: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, className });
  const content = (
    <>
      <span>{children}</span>
      {icon ? <Arrow /> : null}
    </>
  );

  const isExternal = href.startsWith("http");
  const isPlainAnchor = isExternal || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#");

  const link = isPlainAnchor ? (
    <a
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      className={classes}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  ) : (
    <Link href={href} prefetch={prefetch} aria-label={ariaLabel} onClick={onClick} className={classes}>
      {content}
    </Link>
  );

  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: boolean;
};

/** Pill button for forms and interactive controls. */
export function Button({
  children,
  variant = "primary",
  size = "md",
  icon = true,
  className,
  ...props
}: ButtonProps) {
  return (
    <button className={buttonClasses({ variant, size, className })} {...props}>
      <span>{children}</span>
      {icon ? <Arrow /> : null}
    </button>
  );
}
