"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

type MagneticProps = {
  children: ReactNode;
  /** How far the element may drift toward the pointer (0–1 of pointer offset). */
  strength?: number;
  className?: string;
};

/**
 * Pulls its child gently toward the pointer while hovered, then springs back.
 * Mouse-only and disabled for visitors who prefer reduced motion.
 */
export function Magnetic({ children, strength = 0.22, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 240, damping: 18, mass: 0.45 });
  const y = useSpring(0, { stiffness: 240, damping: 18, mass: 0.45 });

  function handleMove(event: PointerEvent<HTMLSpanElement>) {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * strength);
    y.set((event.clientY - rect.top - rect.height / 2) * strength);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x, y }}
      className={cn("inline-flex max-w-full", className)}
    >
      {children}
    </motion.span>
  );
}
