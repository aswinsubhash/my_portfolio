"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Certificate, Check, Copy, CaretDown } from "@phosphor-icons/react";
import { Section } from "@/components/ui/section";
import { SPRING_PILL, EDITORIAL_EASE } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";
import { useContent } from "@/lib/useContent";
import type { Certification, CertificationCategory } from "@/lib/content";
import { cn } from "@/lib/cn";

type Filter = "all" | CertificationCategory;

const INITIAL_COUNT = 6;

function CredentialIdPill({
  id,
  copyLabel,
  copiedLabel,
}: {
  id: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable — no-op
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? copiedLabel : `${copyLabel}: ${id}`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors",
        copied
          ? "border-success/40 bg-success/10 text-success"
          : "border-border bg-bg-elev/70 text-fg-subtle hover:border-accent/40 hover:text-fg",
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 24 }}
            className="inline-flex"
          >
            <Check size={11} weight="bold" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            className="inline-flex"
          >
            <Copy size={11} weight="bold" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
      {copied ? copiedLabel : id}
    </button>
  );
}

export function Certifications() {
  const { certifications, ui } = useContent();
  const labels = ui.certifications;
  const reduce = useReducedMotion();

  const [filter, setFilter] = React.useState<Filter>("all");
  const [expanded, setExpanded] = React.useState(false);

  const filtered = certifications.filter((c) => filter === "all" || c.category === filter);
  const capActive = filter === "all" && !expanded && filtered.length > INITIAL_COUNT;
  const visible = capActive ? filtered.slice(0, INITIAL_COUNT) : filtered;

  const counts: Record<Filter, number> = {
    all: certifications.length,
    "ai-agentic": certifications.filter((c) => c.category === "ai-agentic").length,
    "mobile-cs": certifications.filter((c) => c.category === "mobile-cs").length,
  };

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: labels.allFilter },
    { id: "ai-agentic", label: labels.categories["ai-agentic"] },
    { id: "mobile-cs", label: labels.categories["mobile-cs"] },
  ];

  return (
    <Section
      id="certifications"
      eyebrow={labels.eyebrow}
      title={labels.title}
      description={labels.desc}
    >
      {/* Category tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => {
              setFilter(id);
              setExpanded(false);
            }}
            className={cn(
              "relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors",
              filter === id ? "text-fg" : "text-fg-muted hover:text-fg",
            )}
          >
            {filter === id && (
              <motion.span
                layoutId="cert-filter-pill"
                className="absolute inset-0 rounded-full border border-accent/30 bg-accent-dim"
                transition={SPRING_PILL}
              />
            )}
            <span className="relative">{label}</span>
            <span className="relative font-mono text-[10px] tabular-nums text-fg-subtle">
              {counts[id]}
            </span>
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((cert: Certification, i) => (
          <motion.div
            key={`${filter}-${cert.title}-${cert.issuer}`}
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0.01 : 0.32,
              delay: reduce ? 0 : Math.min(i * 0.035, 0.24),
              ease: EDITORIAL_EASE,
            }}
            className="surface-card flex flex-col gap-3.5 p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent-dim text-accent">
                  <Certificate size={16} weight="duotone" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-display text-[15px] font-bold leading-snug tracking-[var(--ls-title)] text-fg">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-fg-muted">
                    {cert.issuer} ·{" "}
                    <span className="tabular-nums">
                      {labels.issued} {cert.issued}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            {cert.skills && cert.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                  <Chip key={skill}>{skill}</Chip>
                ))}
              </div>
            )}
            {cert.credentialId && (
              <div className="mt-auto pt-1">
                <CredentialIdPill
                  id={cert.credentialId}
                  copyLabel={labels.copyId}
                  copiedLabel={labels.copied}
                />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {filter === "all" && filtered.length > INITIAL_COUNT && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg-card/80 px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/50 hover:bg-bg-elev"
          >
            {expanded ? labels.showLess : `${labels.showAll} (${filtered.length})`}
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="inline-flex"
            >
              <CaretDown size={13} weight="bold" aria-hidden="true" />
            </motion.span>
          </button>
        </div>
      )}
    </Section>
  );
}
