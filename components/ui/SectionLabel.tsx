import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionLabelProps = {
  /** Two-digit section number, e.g. "02". */
  index?: string;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light" | "mint";
};

/** Small mono eyebrow with a rule and optional section number. */
export function SectionLabel({ index, children, className, tone = "dark" }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-3",
        tone === "dark" && "text-muted",
        tone === "light" && "text-paper/65",
        tone === "mint" && "text-charcoal/75",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-block h-px w-8 shrink-0",
          tone === "dark" && "bg-accent-strong",
          tone === "light" && "bg-mint",
          tone === "mint" && "bg-charcoal",
        )}
      />
      {index ? (
        <span
          className={cn(
            tone === "dark" && "text-accent-strong",
            tone === "light" && "text-mint",
            tone === "mint" && "text-charcoal",
          )}
        >
          {index}
        </span>
      ) : null}
      <span>{children}</span>
    </p>
  );
}
