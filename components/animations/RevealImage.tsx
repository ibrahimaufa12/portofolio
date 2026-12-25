"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealImageProps = {
  src: string;
  alt: string;
  /** Classes for the aspect-ratio / rounded wrapper. */
  className?: string;
  imgClassName?: string;
  sizes: string;
  /** Set true for the single largest image above the fold on a page. */
  preload?: boolean;
  delay?: number;
};

/**
 * Image reveal: the frame fades in while the image itself settles from a
 * slight zoom. Built on `next/image` so the browser picks a responsive size.
 */
export function RevealImage({
  src,
  alt,
  className,
  imgClassName,
  sizes,
  preload = false,
  delay = 0,
}: RevealImageProps) {
  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={cn("relative overflow-hidden", className)}
    >
      <motion.div
        initial={{ scale: 1.14 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.4, ease: EASE, delay }}
        className="absolute inset-0"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className={cn("object-cover", imgClassName)}
        />
      </motion.div>
    </motion.div>
  );
}
