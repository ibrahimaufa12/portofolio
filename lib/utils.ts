import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isPublishableHref(href: string | null | undefined): href is string {
  if (!href) return false;
  const value = href.trim();
  if (!value || value === "#") return false;
  const blocked = ["yourdomain", "example.com", "xxx", "placeholder", "TODO"];
  const lower = value.toLowerCase();
  if (blocked.some((token) => lower.includes(token))) return false;
  return (
    value.startsWith("https://") ||
    value.startsWith("http://") ||
    value.startsWith("mailto:") ||
    value.startsWith("tel:")
  );
}
