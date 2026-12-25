"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; label: string };





export function CaseStudyToc({ items, title = "On this page" }: { items: TocItem[]; title?: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={title} className="lg:sticky lg:top-28">
      <p className="eyebrow text-faint">{title}</p>
      <ul className="mt-4 space-y-0.5 border-l border-line">
        {items.map((item, index) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex items-baseline gap-3 py-2 pl-4 text-[0.875rem] leading-snug transition-colors duration-300",
                  isActive ? "font-semibold text-ink" : "font-medium text-muted hover:text-ink",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-[-1px] top-1/2 h-3/5 w-[2px] -translate-y-1/2 rounded-full bg-accent-strong transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    isActive ? "scale-y-100" : "scale-y-0",
                  )}
                />
                <span className={cn("font-mono text-[0.625rem] tracking-[0.12em]", isActive ? "text-accent-strong" : "text-faint")}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
