"use client";

import { MotionConfig } from "motion/react";

/**
 * Global Motion configuration. `reducedMotion="user"` makes every Framer
 * Motion / Motion component on the site honour the operating system's
 * "reduce motion" setting for transform and layout animations.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
