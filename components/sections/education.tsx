"use client";

import { Section } from "@/components/ui/section";
import { useContent } from "@/lib/useContent";

export function Education() {
  const { education, ui } = useContent();

  return (
    <Section id="education" eyebrow={ui.education.eyebrow} title={ui.education.title}>
      <ol className="divide-y divide-border border-y border-border">
        {education.map((entry, i) => (
          <li
            key={i}
            className="grid gap-2 py-5 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] sm:items-baseline sm:gap-8"
          >
            <span className="font-mono text-xs tabular-nums text-fg-subtle">
              {entry.duration}
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-base font-semibold leading-snug tracking-[var(--ls-title)] text-fg">
                {entry.degree}
              </h3>
              <p className="text-sm leading-relaxed text-fg-muted">{entry.institution}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
