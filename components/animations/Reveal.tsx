"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before the reveal starts. */
  delay?: number;
  /** Vertical travel in pixels. */
  y?: number;
  /** Animate every time it enters the viewport instead of once. */
  once?: boolean;
  amount?: number;
  duration?: number;
};

/**
 * Fade-and-rise scroll reveal. Replays cheaply (opacity + transform only) and
 * defers to the OS reduced-motion setting through the global MotionConfig.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
  amount = 0.2,
  duration = 0.9,
}: RevealProps) {
  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
