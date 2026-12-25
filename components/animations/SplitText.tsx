"use client";

import { motion, type Variants } from "motion/react";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type SplitPart = {
  text: string;
  className?: string;
};

type SplitTextProps = {
  /** One or more styled runs. Each run is split into words that rise into view. */
  parts: SplitPart[];
  /** Element to render. Defaults to `span`. */
  as?: "span" | "p" | "div" | "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
  /** Animate immediately on mount (hero text) instead of when scrolled into view. */
  immediate?: boolean;
  amount?: number;
};

const TAGS = {
  span: motion.span,
  p: motion.p,
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
} as const;

/**
 * Staggered word reveal. Words sit inside an overflow-hidden mask and slide up
 * from below the baseline; the accessible name is kept on the container so
 * screen readers hear one clean sentence.
 */
export function SplitText({
  parts,
  as = "span",
  className,
  delay = 0,
  stagger = 0.045,
  duration = 0.85,
  once = true,
  immediate = false,
  amount = 0.35,
}: SplitTextProps) {
  const Tag = TAGS[as];

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word: Variants = {
    hidden: { y: "118%" },
    show: { y: "0%", transition: { duration, ease: EASE } },
  };

  const label = parts.map((part) => part.text).join(" ").replace(/\s+/g, " ").trim();

  return (
    <Tag
      data-reveal
      data-split
      className={cn("block", className)}
      aria-label={label}
      variants={container}
      initial="hidden"
      {...(immediate
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once, amount } })}
    >
      {parts.map((part, partIndex) => {
        const words = part.text.split(/\s+/).filter(Boolean);
        return (
          <span key={partIndex} aria-hidden="true">
            {words.map((text, i) => (
              <span
                key={i}
                className="mr-[0.2em] inline-flex overflow-hidden pb-[0.12em] pr-[0.05em] align-bottom [margin-bottom:-0.12em]"
              >
                <motion.span
                  variants={word}
                  className={cn("inline-block will-change-transform", part.className)}
                >
                  {text}
                </motion.span>
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
