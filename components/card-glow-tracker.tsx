"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

/** Tracks pointer position on .surface-card elements for radial hover sheen. */
export function CardGlowTracker() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;

    let raf = 0;
    let pending: { x: number; y: number; target: HTMLElement } | null = null;

    const flush = () => {
      raf = 0;
      if (!pending) return;
      const { x, y, target } = pending;
      pending = null;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mouse-x", `${x - rect.left}px`);
      target.style.setProperty("--mouse-y", `${y - rect.top}px`);
    };

    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        ".surface-card",
      );
      if (!card) return;
      pending = { x: e.clientX, y: e.clientY, target: card };
      if (!raf) raf = requestAnimationFrame(flush);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return null;
}
