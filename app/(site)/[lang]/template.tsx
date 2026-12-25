"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE, EASE_QUINT } from "@/lib/motion";

/**
 * Page transition. The template remounts on every route change, so each page
 * fades in while a slim ink curtain lifts away from the top of the viewport.
 * The wrapper only animates opacity (never transform) so fixed/sticky and
 * GSAP-pinned children inside it behave normally.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[38vh] origin-top bg-ink"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.75, ease: EASE_QUINT }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE, delay: 0.08 }}
      >
        {children}
      </motion.div>
    </>
  );
}
