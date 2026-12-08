"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/cn";
import { useLang } from "@/lib/i18n";

export type RevealVariant =
  | "fadeUp"
  | "fadeStart"
  | "fadeEnd"
  | "scaleIn"
  | "blurIn"
  | "clipReveal";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
export const SPRING_TACTILE = { type: "spring", stiffness: 420, damping: 32, mass: 0.8 } as const;
export const SPRING_PILL = { type: "spring", stiffness: 500, damping: 36 } as const;

const EASE = EDITORIAL_EASE;

/** Shared in-view config — avoid tight negative margins that stall on mobile Safari. */
export const revealViewport = { once: true, amount: "some" as const };

export function createRevealVariants(
  reduce: boolean | null,
  variant: RevealVariant = "fadeUp",
  rtl = false,
): Variants {
  let resolved = variant;
  if (rtl && (variant === "fadeStart" || variant === "fadeEnd")) {
    resolved = variant === "fadeStart" ? "fadeEnd" : "fadeStart";
  }

  // clip-path sticks invisible on iOS; filter blur is scroll-janky — both → fadeUp.
  if (resolved === "clipReveal" || resolved === "blurIn") {
    resolved = "fadeUp";
  }

  const duration = reduce ? 0.01 : 0.32;
  const baseShow = {
    opacity: 1,
    transition: { duration, ease: EASE },
  };

  switch (resolved) {
    case "fadeStart":
      return {
        hidden: { opacity: 0, x: reduce ? 0 : -12 },
        show: { ...baseShow, x: 0 },
      };
    case "fadeEnd":
      return {
        hidden: { opacity: 0, x: reduce ? 0 : 12 },
        show: { ...baseShow, x: 0 },
      };
    case "scaleIn":
      return {
        hidden: { opacity: 0, scale: reduce ? 1 : 0.97 },
        show: { ...baseShow, scale: 1 },
      };
    case "fadeUp":
    default:
      return {
        hidden: { opacity: 0, y: reduce ? 0 : 10 },
        show: { ...baseShow, y: 0 },
      };
  }
}

export function useItemVariants(): Variants {
  const reduce = useReducedMotion();
  const { lang } = useLang();
  return createRevealVariants(reduce, "fadeUp", lang === "ar");
}

export function useRevealVariants(variant: RevealVariant = "fadeUp"): Variants {
  const reduce = useReducedMotion();
  const { lang } = useLang();
  return createRevealVariants(reduce, variant, lang === "ar");
}

/** @deprecated Use useItemVariants() for reduced-motion safety */
export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

type RevealProps = {
  delay?: number;
  y?: number;
  variant?: RevealVariant;
  className?: string;
  children?: React.ReactNode;
};

export function Reveal({
  delay = 0,
  y,
  variant = "fadeUp",
  className,
  children,
}: RevealProps) {
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const variants = createRevealVariants(reduce, variant, lang === "ar");
  if (y !== undefined && variant === "fadeUp") {
    variants.hidden = { opacity: 0, y: reduce ? 0 : y };
    variants.show = {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0.01 : 0.6,
        ease: EASE,
        delay: reduce ? 0 : delay,
      },
    };
  } else if (delay > 0) {
    variants.show = {
      ...variants.show,
      transition: {
        ...(typeof variants.show === "object" && "transition" in variants.show
          ? variants.show.transition
          : {}),
        delay: reduce ? 0 : delay,
      },
    };
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      variants={variants}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export const Stagger = React.forwardRef<
  HTMLDivElement,
  {
    className?: string;
    children?: React.ReactNode;
    delayChildren?: number;
    stagger?: number;
  }
>(function Stagger(
  { className, children, delayChildren = 0, stagger = 0.06 },
  ref,
) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : stagger,
        delayChildren: reduce ? 0 : delayChildren,
      },
    },
  };
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      variants={variants}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
});

export function StaggerItem({
  variant = "fadeUp",
  className,
  children,
}: {
  variant?: RevealVariant;
  className?: string;
  children?: React.ReactNode;
}) {
  const variants = useRevealVariants(variant);
  return (
    <motion.div variants={variants} className={cn(className)}>
      {children}
    </motion.div>
  );
}

type MaskRevealProps = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  mode?: "mount" | "inView";
  className?: string;
  as?: "span" | "div";
};

export function MaskReveal({
  children,
  delay = 0,
  duration = 0.7,
  mode = "inView",
  className,
  as = "span",
}: MaskRevealProps) {
  const reduce = useReducedMotion();
  const Wrapper = as === "div" ? "div" : "span";
  const Tag = as === "div" ? motion.div : motion.span;
  const display = as === "div" ? "block" : "inline-block";

  const variants: Variants = {
    hidden: {
      y: reduce ? 0 : "105%",
      opacity: reduce ? 1 : 0,
    },
    show: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: reduce ? 0.01 : duration,
        ease: EDITORIAL_EASE,
        delay: reduce ? 0 : delay,
      },
    },
  };

  const inView = mode === "inView";

  return (
    <Wrapper className={cn(display, "overflow-hidden", className)}>
      <Tag
        className={cn(display, "will-change-transform")}
        variants={variants}
        initial="hidden"
        {...(inView
          ? { whileInView: "show", viewport: revealViewport }
          : { animate: "show" })}
      >
        {children}
      </Tag>
    </Wrapper>
  );
}
