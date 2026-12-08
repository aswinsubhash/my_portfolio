"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { createRevealVariants, revealViewport, useRevealVariants, MaskReveal } from "@/components/ui/reveal";
import { motion } from "motion/react";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  id: string;
  eyebrow?: string;
  eyebrowSigil?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  containerClassName?: string;
};

export function Section({
  id,
  eyebrow,
  eyebrowSigil: _eyebrowSigil,
  title,
  description,
  className,
  containerClassName,
  children,
  ...rest
}: SectionProps) {
  const reduce = useReducedMotion();
  const eyebrowVariants = useRevealVariants("fadeStart");
  void _eyebrowSigil;

  return (
    <section
      id={id}
      className={cn(
        "section-shell relative scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32",
        className,
      )}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent"
      />

      <div
        className={cn(
          "mx-auto flex w-full max-w-6xl flex-col gap-12",
          containerClassName,
        )}
      >
        {(eyebrow || title || description) && (
          <header className="relative flex flex-col gap-3">
            {eyebrow && (
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={revealViewport}
                variants={eyebrowVariants}
                transition={{ delay: reduce ? 0 : 0.05 }}
              >
                <span className="eyebrow">{eyebrow}</span>
              </motion.div>
            )}
            {title && (
              <MaskReveal as="div" delay={reduce ? 0 : 0.08}>
                <h2 className="font-display text-3xl font-bold tracking-[var(--ls-title)] leading-[var(--lh-title)] text-fg sm:text-4xl lg:text-[3rem]">
                  {title}
                </h2>
              </MaskReveal>
            )}
            {description && (
              <motion.p
                initial="hidden"
                whileInView="show"
                viewport={revealViewport}
                variants={createRevealVariants(reduce, "fadeUp")}
                transition={{ delay: reduce ? 0 : 0.18 }}
                className="max-w-2xl text-pretty text-[15px] leading-relaxed text-fg-muted"
              >
                {description}
              </motion.p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
