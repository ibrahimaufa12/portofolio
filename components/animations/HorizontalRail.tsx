"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/data/i18n";
import { fillTemplate, localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export type RailItem = {
  slug: string;
  title: string;
  category: string;
  cover: string;
  year: string;
  brand: string | null;
  isSample: boolean;
};

type HorizontalRailProps = {
  items: RailItem[];
  locale: Locale;
  copy: Dictionary["home"]["rail"];
};

/**
 * "Selected work" rail. On desktop (>= 1024px, no reduced-motion preference)
 * GSAP ScrollTrigger pins the section and translates the track horizontally as
 * the page scrolls. Everywhere else — mobile, reduced motion, no JS — it
 * degrades to a native horizontal snap-scroller.
 */
export function HorizontalRail({ items, locale, copy }: HorizontalRailProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (reduce || !desktop) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const section = sectionRef.current;
        const track = trackRef.current;
        if (!section || !track) return;

        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const ctx = gsap.context(() => {
          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${distance() + window.innerHeight * 0.25}`,
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });
        }, section);

        setEnhanced(true);
        // Recalculate once the enhanced layout classes have been applied.
        requestAnimationFrame(() => ScrollTrigger.refresh());

        cleanup = () => {
          ctx.revert();
          gsap.set(track, { clearProps: "transform" });
        };
      } catch {
        /* Fall back to the native scroller. */
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
      setEnhanced(false);
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative overflow-hidden bg-paper">
      <div
        className={cn(
          "flex flex-col justify-center py-16 lg:py-0",
          enhanced && "lg:h-screen",
        )}
      >
        <div className="container-page flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span className="inline-block h-px w-8 bg-accent-strong" />
              {copy.eyebrow}
            </p>
            <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.5rem)]">
              {copy.titleLead}
              <em className="italic text-accent-strong">{copy.titleItalic}</em>
            </h2>
          </div>
          <Link
            href={localePath(locale, "/case-studies")}
            className="u-line hidden shrink-0 items-center gap-2 text-[0.9375rem] font-semibold sm:inline-flex"
          >
            {copy.all}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div
          role="region"
          aria-label={copy.label}
          className={cn(
            "mt-10 lg:mt-12",
            enhanced
              ? "overflow-hidden"
              : "no-scrollbar snap-x snap-mandatory overflow-x-auto scroll-px-5 sm:scroll-px-8",
          )}
        >
          <div
            ref={trackRef}
            className="flex w-max gap-5 px-5 pb-2 sm:gap-6 sm:px-8 lg:gap-8 lg:pb-0 lg:pl-[max(3rem,calc((100vw-1440px)/2+3rem))] lg:pr-24"
          >
            {items.map((item, index) => (
              <Link
                key={item.slug}
                href={localePath(locale, `/case-studies/${item.slug}`)}
                data-cursor
                data-cursor-label={copy.viewCursor}
                className={cn(
                  "group flex w-[78vw] shrink-0 snap-start flex-col sm:w-[420px] lg:w-[460px]",
                  // Slight vertical offset gives the rail an editorial rhythm.
                  index % 2 === 1 && "lg:mt-10",
                )}
              >
                <div className="relative aspect-[16/11] overflow-hidden rounded-[1.75rem] border border-line bg-mist">
                  <Image
                    src={item.cover}
                    alt={
                      item.brand
                        ? fillTemplate(copy.previewAltBrand, { title: item.title, brand: item.brand })
                        : fillTemplate(copy.previewAlt, { title: item.title })
                    }
                    fill
                    sizes="(min-width: 1024px) 460px, 80vw"
                    className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ink backdrop-blur-sm">
                    {item.category}
                  </span>
                  {item.isSample ? (
                    <span className="absolute right-4 top-4 rounded-full border border-ink/10 bg-surface/90 px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted backdrop-blur-sm">
                      {copy.sample}
                    </span>
                  ) : null}
                  <span className="absolute bottom-4 right-4 grid size-11 translate-y-2 place-items-center rounded-full bg-ink text-paper opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight aria-hidden="true" className="size-5" />
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-6">
                  <div>
                    <p className="eyebrow text-muted">
                      {String(index + 1).padStart(2, "0")} — {item.year}
                    </p>
                    <h3 className="mt-2 font-serif text-[1.7rem] leading-[1.05] tracking-[-0.02em] sm:text-[2rem]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1 hidden max-w-[12rem] text-right text-[0.8125rem] leading-relaxed text-muted sm:block">
                    {item.brand ? fillTemplate(copy.conceptFor, { brand: item.brand }) : item.category}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="container-page mt-10 hidden lg:block">
          <div className="flex items-center gap-4">
            <span className="eyebrow shrink-0 text-muted">{copy.scroll}</span>
            <div className="h-px flex-1 bg-line">
              <div ref={progressRef} className="h-px origin-left scale-x-0 bg-ink" />
            </div>
            <span className="eyebrow shrink-0 text-muted">
              {String(items.length).padStart(2, "0")} {copy.projectsUnit}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
