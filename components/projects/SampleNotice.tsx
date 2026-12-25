import { Info } from "lucide-react";
import type { Dictionary } from "@/data/i18n";
import { fillTemplate } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Flags sample content honestly. Rendered next to anything that uses the
 * fictional demo brands shipped with this template.
 */
export function SampleNotice({
  copy,
  brand,
  className,
  compact = false,
}: {
  copy: Dictionary["sampleNotice"];
  brand?: string | null;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-amber/30 bg-amber-soft px-4 py-3.5 text-[0.8125rem] leading-relaxed text-ink/80 sm:text-sm",
        className,
      )}
    >
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber" />
      <p>
        <span className="font-semibold text-ink">{copy.title}</span>{" "}
        {brand ? (
          <span className="font-semibold text-ink">
            {fillTemplate(copy.withBrand, { brand })}
          </span>
        ) : (
          copy.noBrand
        )}
        {compact ? (
          copy.compact
        ) : (
          <>
            {copy.detail}
            <span className="whitespace-nowrap font-mono text-[0.75rem] text-ink">{copy.code}</span>{" "}
            {copy.detailAfter}
            <span className="font-mono text-[0.75rem] text-ink">{copy.flag}</span>
            {copy.detailEnd}
          </>
        )}
      </p>
    </div>
  );
}
