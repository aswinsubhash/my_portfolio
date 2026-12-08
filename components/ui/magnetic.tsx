"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { useCoarsePointer } from "@/lib/use-coarse-pointer";
import { cn } from "@/lib/cn";

type MagneticProps = {
  children: React.ReactNode;
  strength?: number;
  className?: string;
};

export function Magnetic({ children, strength = 6, className }: MagneticProps) {
  const reduce = useReducedMotion();
  const coarse = useCoarsePointer();
  const active = !reduce && !coarse;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 260, damping: 20, mass: 0.5 };
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!active) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    mx.set(relX * strength);
    my.set(relY * strength);
  };

  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  if (!active) {
    return <div className={cn("inline-flex", className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("inline-flex", className)}
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </motion.div>
  );
}
