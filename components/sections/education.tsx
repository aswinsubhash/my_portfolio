"use client";

import { motion, useReducedMotion } from "motion/react";
import { Student, CalendarBlank } from "@phosphor-icons/react";
import { Section } from "@/components/ui/section";
import { Stagger, useRevealVariants } from "@/components/ui/reveal";
import { useContent } from "@/lib/useContent";

export function Education() {
  const { education, ui } = useContent();
  const itemVariants = useRevealVariants("fadeUp");
  const reduce = useReducedMotion();

  return (
    <Section id="education" eyebrow={ui.education.eyebrow} title={ui.education.title}>
      <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
        {education.map((entry, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            transition={{ duration: reduce ? 0.01 : 0.5 }}
            className="surface-card flex flex-col gap-4 p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/30 bg-accent-dim text-accent">
                <Student size={17} weight="duotone" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elev/70 px-2.5 py-1 font-mono text-[10px] tabular-nums text-fg-muted">
                <CalendarBlank size={11} weight="bold" aria-hidden="true" className="text-accent/70" />
                {entry.duration}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-display text-base font-bold leading-snug tracking-[var(--ls-title)] text-fg">
                {entry.degree}
              </h3>
              <p className="text-sm leading-relaxed text-fg-muted">{entry.institution}</p>
            </div>
          </motion.div>
        ))}
      </Stagger>
    </Section>
  );
}
