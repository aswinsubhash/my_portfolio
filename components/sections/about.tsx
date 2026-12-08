"use client";

import { Section } from "@/components/ui/section";
import { useContent } from "@/lib/useContent";

export function About() {
  const { personal, skills, ui } = useContent();
  const spec = ui.about_spec;
  const rows = [
    { id: "base", key: spec.base, value: personal.location },
    { id: "focus", key: spec.focus, value: spec.focusVal },
    { id: "experience", key: spec.experience, value: spec.expVal },
    { id: "platforms", key: spec.platforms, value: spec.platformsVal },
  ];

  return (
    <Section id="about" eyebrow={ui.about.eyebrow} title={ui.about.title}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:gap-14">
        <div className="flex flex-col gap-8">
          <p className="text-base leading-relaxed text-fg-muted sm:text-[17px]">
            {personal.bio}
          </p>
          <div className="surface-panel flex flex-col divide-y divide-border p-0">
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
          </div>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {skills.map((group, i) => (
            <div
              key={i}
              className="grid gap-2 py-4 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] sm:items-baseline sm:gap-6"
            >
              <div className="flex items-baseline justify-between gap-2 sm:justify-start">
                <h3 className="font-mono text-xs font-medium text-fg">{group.group}</h3>
                <span className="font-mono text-[10px] tabular-nums text-fg-subtle">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-fg-muted">
                {group.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
