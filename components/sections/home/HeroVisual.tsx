"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { LogoMark } from "@/components/navigation/Logo";
import type { Dictionary } from "@/data/i18n";

/** Hero collage: two tilted browser previews with a gentle scroll parallax. */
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
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.05rem] bg-mist sm:rounded-[1.35rem]">
            <Image
              src="/images/projects/landing.jpg"
              alt={copy.landingAlt}
              fill
              preload
              sizes="(min-width: 1024px) 520px, 85vw"
              className="object-cover"
            />
          </div>
        </div>
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: yFront }}
        className="absolute -bottom-2 left-0 w-[52%] sm:-bottom-2 sm:left-2"
      >
        <div
          className="rounded-[1.3rem] border border-ink/10 bg-surface p-2 shadow-[0_36px_70px_-40px_rgba(23,25,27,0.45)] sm:rounded-[1.5rem]"
          style={{ rotate: "3.2deg" }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[0.9rem] bg-mist sm:rounded-[1.1rem]">
            <Image
              src="/images/projects/portfolio.jpg"
              alt={copy.portfolioAlt}
              fill
              sizes="(min-width: 1024px) 280px, 45vw"
              className="object-cover object-left"
            />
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
