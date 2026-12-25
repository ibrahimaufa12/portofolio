"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  question: string;
  answer: string;
};

type AccordionProps = {
  items: readonly AccordionItem[];
  /** Index of the item open on first render. Use -1 for all closed. */
  defaultOpen?: number;
  className?: string;
  tone?: "light" | "dark";
};

/**
 * Accessible FAQ accordion: buttons with `aria-expanded` / `aria-controls`,
 * animated height, and a plus icon that rotates into a minus.
 */
export function Accordion({ items, defaultOpen = 0, className, tone = "light" }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpen >= 0 && defaultOpen < items.length ? defaultOpen : null);
  const baseId = useId();

  return (
    <div className={cn("divide-y", tone === "light" ? "divide-line border-y border-line" : "divide-ivory/12 border-y border-ivory/12", className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className={cn(
                  "group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors sm:py-7",
                  tone === "light" ? "text-ink hover:text-accent-strong" : "text-ivory hover:text-lime",
                )}
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span
                    className={cn(
                      "eyebrow shrink-0 translate-y-[-0.05em]",
                      tone === "light" ? "text-muted" : "text-ivory/50",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg font-semibold leading-snug tracking-[-0.02em] sm:text-[1.375rem]">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    tone === "light"
                      ? isOpen
                        ? "rotate-45 border-ink bg-ink text-paper"
                        : "border-ink/15 text-ink group-hover:border-ink"
                      : isOpen
                        ? "rotate-45 border-lime bg-lime text-charcoal"
                        : "border-ivory/20 text-ivory group-hover:border-lime",
                  )}
                >
                  <Plus className="size-4" strokeWidth={2} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      "max-w-2xl pb-7 pl-0 text-[0.9875rem] leading-[1.75] sm:pb-8 sm:pl-[3.4rem] sm:text-base",
                      tone === "light" ? "text-muted" : "text-ivory/65",
                    )}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
