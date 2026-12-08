"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { useWindowScroll } from "@/lib/use-window-scroll";

export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { progress } = useWindowScroll();
  const scaleX = useSpring(progress, {
    stiffness: 180,
    damping: 30,
    mass: 0.3,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      data-print-hide
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent-strong via-accent to-sky rtl:origin-right"
      style={{ scaleX }}
    />
  );
}
