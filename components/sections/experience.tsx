"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MapPin } from "@phosphor-icons/react";
import { Section } from "@/components/ui/section";
import { useRevealVariants, revealViewport, EDITORIAL_EASE } from "@/components/ui/reveal";
import { useContent } from "@/lib/useContent";

export function Experience() {
  const { experience, ui } = useContent();
  const itemVariants = useRevealVariants("fadeUp");
  const reduce = useReducedMotion();

  const timelineRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 0.9], [0, 1]);

  return (
    <Section
      id="experience"
      eyebrow={ui.experience.eyebrow}
      title={ui.experience.title}
    >
      <div ref={timelineRef} className="relative flex flex-col gap-10 sm:gap-12">
        {/* Scroll-drawn spine */}
        <div
          aria-hidden="true"
          className="absolute inset-y-2 start-[7px] w-px bg-border md:start-[7px]"
        />
        <motion.div
          aria-hidden="true"
          style={reduce ? undefined : { scaleY: spineScale }}
          className="absolute inset-y-2 start-[7px] w-px origin-top bg-gradient-to-b from-accent via-accent/40 to-transparent"
        />

        {experience.map((exp, i) => (
          <div key={i} className="relative ps-8 md:ps-10">
            {/* Milestone node */}
            <motion.span
              initial={{ scale: reduce ? 1 : 0 }}
              whileInView={{ scale: 1 }}
              viewport={revealViewport}
              transition={{ type: "spring", stiffness: 420, damping: 22 }}
              className="absolute start-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center"
            >
              <span
                aria-hidden="true"
                className="absolute inline-flex h-full w-full rounded-full bg-accent/25"
              />
              <span
                aria-hidden="true"
                className="relative inline-flex h-[9px] w-[9px] rounded-full border-2 border-accent bg-bg"
              />
            </motion.span>

            <div className="flex flex-col gap-5 md:flex-row md:gap-8">
              {/* Metadata column */}
              <div className="flex shrink-0 flex-col gap-2 md:w-52">
                <span className="inline-flex w-fit items-center rounded-full border border-accent/30 bg-accent-dim px-3 py-1 font-mono text-xs tabular-nums text-accent">
                  {exp.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-fg-subtle">
                  <MapPin size={12} weight="bold" aria-hidden="true" className="text-accent/70" />
                  {exp.location}
                </span>
              </div>

              {/* Role card */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="show"
                viewport={revealViewport}
                transition={{ duration: reduce ? 0.01 : 0.6, ease: EDITORIAL_EASE }}
                className="surface-card flex-1 p-6 sm:p-7"
              >
                <div className="mb-4 flex flex-col gap-1">
                  <h3 className="font-display text-xl font-bold tracking-[var(--ls-title)] text-fg">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-fg-muted">{exp.company}</p>
                </div>
                <motion.ul
                  initial="hidden"
                  whileInView="show"
                  viewport={revealViewport}
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: reduce ? 0 : 0.05 } },
                  }}
                  className="flex flex-col gap-2.5"
                >
                  {exp.description.map((bullet, i) => (
                    <motion.li
                      key={i}
                      variants={itemVariants}
                      className="flex items-start gap-3 text-sm leading-relaxed text-fg-muted"
                    >
                      <span aria-hidden="true" className="mt-2.5 h-px w-3.5 shrink-0 bg-accent/70" />
                      {bullet}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
