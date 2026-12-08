"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  DeviceMobile,
  Stack,
  Blueprint,
  Database,
  PlugsConnected,
  GitBranch,
  Sparkle,
} from "@phosphor-icons/react";
import { Section } from "@/components/ui/section";
import { Stagger, useRevealVariants, revealViewport } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";
import { useContent } from "@/lib/useContent";
import { cn } from "@/lib/cn";

const GROUP_ICONS = [DeviceMobile, Stack, Blueprint, Database, PlugsConnected, GitBranch, Sparkle];

export function About() {
  const { personal, skills, ui } = useContent();
  const spec = ui.about_spec;
  const itemVariants = useRevealVariants("fadeUp");
  const reduce = useReducedMotion();

  const rows = [
    { id: "base", key: spec.base, value: personal.location },
    { id: "focus", key: spec.focus, value: spec.focusVal },
    { id: "experience", key: spec.experience, value: spec.expVal },
    { id: "platforms", key: spec.platforms, value: spec.platformsVal },
  ];

  return (
    <Section id="about" eyebrow={ui.about.eyebrow} title={ui.about.title}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-14">
        {/* Left: narrative + spec panel */}
        <div className="flex flex-col gap-8">
          <motion.p
            variants={itemVariants}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="text-base leading-relaxed text-fg-muted sm:text-[17px]"
          >
            {personal.bio}
          </motion.p>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="surface-card flex flex-col divide-y divide-border p-0"
          >
            {rows.map((row) => (
              <div key={row.id} className="flex items-baseline justify-between gap-4 px-5 py-3.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
                  {row.key}
                </span>
                <span className="text-end text-sm font-medium text-fg">{row.value}</span>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 px-5 py-3.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
                {spec.status}
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-fg">
                <span className="status-ping" aria-hidden="true" />
                {spec.available}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right: capability matrix */}
        <Stagger className="grid gap-4 sm:grid-cols-2" stagger={0.06}>
          {skills.map((group, i) => {
            const Icon = GROUP_ICONS[i % GROUP_ICONS.length];
            const isLastOdd = skills.length % 2 === 1 && i === skills.length - 1;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                transition={{ duration: reduce ? 0.01 : 0.5 }}
                className={cn("surface-card flex flex-col gap-3.5 p-5", isLastOdd && "sm:col-span-2")}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/30 bg-accent-dim text-accent">
                      <Icon size={15} weight="duotone" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-sm font-semibold text-fg">{group.group}</h3>
                  </div>
                  <span className="font-mono text-[10px] tabular-nums text-fg-subtle">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </Stagger>
      </div>
    </Section>
  );
}
