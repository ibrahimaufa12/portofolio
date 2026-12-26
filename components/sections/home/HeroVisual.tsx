"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { LogoMark } from "@/components/navigation/Logo";
import type { Dictionary } from "@/data/i18n";

/** Hero collage: a browser preview and a floating build card with gentle parallax. */
export function HeroVisual({ copy }: { copy: Dictionary["home"]["heroVisual"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], [36, -48]);
  const yFront = useTransform(scrollYProgress, [0, 1], [64, -72]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[540px] pb-14 pl-4 pr-1 sm:pb-16 lg:max-w-none">
      {/* Decorative mint block + dot grid behind the previews */}
      <div
        aria-hidden="true"
        className="absolute -right-3 top-4 -z-10 h-[62%] w-[60%] rounded-[2.25rem] bg-mint sm:-right-6 lg:right-0"
      />
      <div aria-hidden="true" className="bg-dotgrid-blue absolute -left-2 bottom-6 -z-10 size-36 rounded-full opacity-80" />

      <motion.div style={reduce ? undefined : { y: yBack }} className="relative ml-auto w-[88%]">
        <div
          className="rounded-[1.5rem] border border-ink/10 bg-surface p-2 shadow-[0_44px_90px_-50px_rgba(23,25,27,0.5)] sm:rounded-[1.9rem] sm:p-2.5"
          style={{ rotate: "-2.4deg" }}
        >
          <div className="flex items-center gap-2 px-2 py-2">
            <span className="flex shrink-0 gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-line-strong" />
              <span className="size-2.5 rounded-full bg-mint" />
              <span className="size-2.5 rounded-full bg-accent" />
            </span>
            <span className="mx-auto truncate rounded-full bg-mist px-3 py-1 font-mono text-[0.6rem] tracking-[0.03em] text-muted">
              {copy.browserLabel}
            </span>
            <span className="w-8 shrink-0" aria-hidden="true" />
          </div>

          <div className="relative overflow-hidden rounded-[1.05rem] bg-paper sm:rounded-[1.35rem]">
            <div className="flex items-center justify-between border-b border-line/70 px-4 py-3">
              <span className="flex items-center gap-2 text-[0.8125rem] font-extrabold tracking-[-0.04em] text-ink">
                <LogoMark className="h-3.5 w-auto text-ink" />
                IBRAF
              </span>
              <span className="flex items-center gap-3" aria-hidden="true">
                <span className="h-1 w-6 rounded-full bg-line-strong" />
                <span className="h-1 w-4 rounded-full bg-line" />
                <span className="h-5 w-12 rounded-full bg-charcoal" />
              </span>
            </div>

            <div className="grid gap-4 p-4 sm:grid-cols-[1.05fr_0.95fr] sm:p-5">
              <div className="flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-accent-strong">
                    {copy.designLabel}
                  </p>
                  <p className="mt-2 font-serif text-[1.35rem] leading-[0.98] tracking-[-0.02em] text-ink sm:text-[1.6rem]">
                    Clear websites for{" "}
                    <em className="italic text-accent-strong">real businesses.</em>
                  </p>
                  <p className="mt-2.5 text-[0.625rem] leading-[1.55] text-muted sm:text-[0.6875rem]">
                    {copy.designNote}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-2" aria-hidden="true">
                  <span className="h-6 w-20 rounded-full bg-lime" />
                  <span className="h-6 w-16 rounded-full border border-ink/15" />
                </div>
              </div>

              <div className="flex flex-col gap-2 rounded-[0.9rem] bg-mist p-2.5 sm:gap-2.5 sm:p-3">
                <div className="flex items-center justify-between">
                  <span className="h-2 w-10 rounded-full bg-ink/70" />
                  <span className="size-2 rounded-full bg-accent-strong" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="h-14 rounded-[0.6rem] bg-surface sm:h-16" />
                  <span className="h-14 rounded-[0.6rem] bg-charcoal sm:h-16" />
                </div>
                <div className="space-y-1.5">
                  <span className="block h-1.5 w-full rounded-full bg-ink/20" />
                  <span className="block h-1.5 w-4/5 rounded-full bg-ink/12" />
                  <span className="block h-1.5 w-3/5 rounded-full bg-ink/10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: yFront }}
        className="absolute -bottom-2 left-0 w-[54%] sm:-bottom-2 sm:left-2"
      >
        <div
          className="rounded-[1.3rem] border border-ink/10 bg-charcoal p-4 text-ivory shadow-[0_36px_70px_-40px_rgba(23,25,27,0.6)] sm:rounded-[1.5rem] sm:p-5"
          style={{ rotate: "3.2deg" }}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-lime">
              {copy.buildLabel}
            </p>
            <span className="size-2 rounded-full bg-lime" aria-hidden="true" />
          </div>
          <p className="mt-3 text-[0.75rem] leading-[1.55] text-ivory/75 sm:text-[0.875rem]">
            {copy.buildNote}
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2" aria-hidden="true">
            <span className="h-1 rounded-full bg-lime/80" />
            <span className="h-1 rounded-full bg-ivory/25" />
            <span className="h-1 rounded-full bg-ivory/15" />
          </div>
        </div>
      </motion.div>

      <div className="absolute right-0 top-[-1.1rem] hidden items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-ivory sm:inline-flex lg:-top-5">
        <LogoMark className="h-4 w-auto text-lime [--logo-shade:rgba(196,243,107,0.35)]" />
        {copy.badge}
      </div>
    </div>
  );
}
