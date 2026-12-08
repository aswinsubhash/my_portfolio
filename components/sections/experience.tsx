"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Section } from "@/components/ui/section";
import { useContent } from "@/lib/useContent";

export function Experience() {
  const { experience, ui } = useContent();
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
            <span
              aria-hidden="true"
              className="absolute start-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-accent/40 bg-bg"
            >
              <span className="h-[7px] w-[7px] rounded-full bg-accent" />
            </span>

            <div className="flex flex-col gap-5 md:flex-row md:gap-8">
              <div className="flex shrink-0 flex-col gap-2 md:w-52">
                <span className="font-mono text-xs font-medium tabular-nums text-accent">
                  {exp.duration}
                </span>
                <span className="text-xs text-fg-subtle">{exp.location}</span>
              </div>

              <div
                className={`flex-1 ${i < experience.length - 1 ? "border-b border-border/70 pb-10" : ""}`}
              >
                <div className="mb-4 flex flex-col gap-1">
                  <h3 className="font-display text-xl font-semibold tracking-[var(--ls-title)] text-fg">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-fg-muted">{exp.company}</p>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {exp.description.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-fg-muted">
                      <span aria-hidden="true" className="mt-2.5 h-px w-3.5 shrink-0 bg-border-strong" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
