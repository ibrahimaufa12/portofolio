import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shown wherever a live website URL has not been linked yet. It is deliberately
 * not a link and not a button: an honest, visibly inactive state beats a dead
 * link or a fake click handler.
 */
export function DisabledAction({
  children,
  className,
  title = "Live URL not linked yet. Add the real address in data/projects.ts when the site is online.",
}: {
  children: ReactNode;
  className?: string;
  title?: string;
}) {
  return (
    <span
      aria-disabled="true"
      title={title}
      className={cn(
        "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full border border-dashed border-ink/25 bg-transparent px-5 py-2.5 text-[0.8125rem] font-semibold text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
