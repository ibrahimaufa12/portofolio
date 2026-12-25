import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/navigation/Logo";

type MarqueeProps = {
  items: string[];
  className?: string;
  /** Seconds for one full loop. */
  duration?: number;
  itemClassName?: string;
};

/**
 * Pure-CSS infinite marquee. Decorative (hidden from assistive tech) and
 * paused automatically for reduced-motion visitors via globals.css.
 */
export function Marquee({ items, className, duration = 42, itemClassName }: MarqueeProps) {
  const half = (
    <div className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <span
          key={index}
          className={cn(
            "flex shrink-0 items-center gap-6 pr-6 font-serif text-[1.65rem] leading-none tracking-[-0.02em] sm:gap-8 sm:pr-8 sm:text-[2.1rem]",
            itemClassName,
          )}
        >
          {item}
          <LogoMark
            aria-hidden="true"
            className="h-[0.68em] w-auto shrink-0 text-ink [--logo-shade:var(--c-lime)]"
          />
        </span>
      ))}
    </div>
  );

  return (
    <div aria-hidden="true" className={cn("marquee relative flex overflow-hidden", className)}>
      <div
        className="marquee-track flex w-max items-center"
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {half}
        {half}
      </div>
    </div>
  );
}
