"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type ScrollTextProps = {
  text: string;
  className?: string;
};

/**
 * Scroll-linked paragraph highlight (GSAP ScrollTrigger). Words begin muted
 * and brighten as the paragraph moves through the viewport. GSAP is imported
 * lazily so it never touches the initial bundle, and everything is skipped for
 * reduced-motion visitors (the paragraph simply renders in full).
 */
export function ScrollText({ text, className }: ScrollTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled || !ref.current) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const targets = ref.current?.querySelectorAll<HTMLElement>("[data-word]");
          if (!targets || targets.length === 0) return;
          gsap.fromTo(
            targets,
            { opacity: 0.16 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.06,
              scrollTrigger: {
                trigger: ref.current,
                start: "top 80%",
                end: "bottom 52%",
                scrub: 0.4,
              },
            },
          );
        }, ref);
      } catch {
        /* If GSAP fails to load, the paragraph stays fully visible. */
      }
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [text]);

  return (
    <p ref={ref} className={cn("flex flex-wrap", className)}>
      {words.map((word, index) => (
        <span key={index} data-word className="mr-[0.24em] inline-block">
          {word}
        </span>
      ))}
    </p>
  );
}
