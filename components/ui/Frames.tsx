import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  /** Address shown in the fake browser bar. Use the real domain when available. */
  url?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
};

/** Clean desktop browser frame used for website screenshots. */
export function BrowserFrame({ url = "preview.local", children, className, bodyClassName }: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "rounded-[1.4rem] border border-ink/10 bg-surface p-2 shadow-[0_44px_90px_-52px_rgba(23,25,27,0.5)] sm:rounded-[1.8rem] sm:p-2.5",
        className,
      )}
    >
      <div className="flex items-center gap-3 px-2 py-2 sm:px-3">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-mint" />
          <span className="size-2.5 rounded-full bg-accent" />
        </span>
        <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-full bg-mist px-3 py-1 font-mono text-[0.625rem] tracking-[0.03em] text-muted sm:text-[0.6875rem]">
          <Lock aria-hidden="true" className="size-3 shrink-0" />
          <span className="truncate">{url}</span>
        </span>
        <span className="w-10 shrink-0" aria-hidden="true" />
      </div>
      <div className={cn("relative aspect-[4/3] overflow-hidden rounded-[0.9rem] bg-mist sm:rounded-[1.3rem]", bodyClassName)}>
        {children}
      </div>
    </div>
  );
}

/** Phone frame sized to the 1170 × 2532 mobile mockups. */
export function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-[200px] rounded-[2.5rem] border-[7px] border-charcoal bg-charcoal shadow-[0_44px_80px_-42px_rgba(23,25,27,0.6)] sm:w-[236px] sm:rounded-[2.9rem] sm:border-[8px]",
        className,
      )}
    >
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2rem] bg-paper sm:rounded-[2.3rem]">
        {children}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-2.5 h-5 w-[34%] -translate-x-1/2 rounded-full bg-charcoal"
        />
      </div>
    </div>
  );
}
