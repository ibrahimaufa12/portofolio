"use client";

import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/lib/lenis";
import { cn } from "@/lib/utils";

export function BackToTop({
  className,
  label = "Back to top",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={cn(
        "group inline-flex items-center gap-3 text-sm font-semibold text-ivory/70 transition-colors duration-300 hover:text-lime",
        className,
      )}
    >
      {label}
      <span className="grid size-9 place-items-center rounded-full border border-ivory/20 transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-charcoal">
        <ArrowUp aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </span>
    </button>
  );
}
