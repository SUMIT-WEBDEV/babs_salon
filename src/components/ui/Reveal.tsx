"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, viewportOnce } from "@/lib/motion";

/**
 * Single reuse point for scroll-triggered reveals.
 * Animates once when scrolled into view; renders children plain (no transform)
 * when the user prefers reduced motion.
 */
export default function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  variants?: Variants;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span" | "article";
}) {
  const reduce = useReducedMotion();
  // Cast the union of motion tags to one concrete type so prop-spreading checks.
  const MotionTag = motion[as] as typeof motion.div;

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  );
}
