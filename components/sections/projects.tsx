"use client";

import * as React from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  CheckCircle,
  DeviceMobile,
  LinkSimple,
  X,
} from "@phosphor-icons/react";
import { FaGooglePlay, FaAppStoreIos } from "react-icons/fa6";
import { Section } from "@/components/ui/section";
import {
  EDITORIAL_EASE,
  SPRING_PILL,
  SPRING_TACTILE,
  Reveal,
} from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { useContent } from "@/lib/useContent";
import { OPEN_PROJECT_EVENT } from "@/lib/events";
import { projectMedia, type Project, type ProjectSlug } from "@/lib/content";
import { isTopModal, useModalOverlay } from "@/lib/use-overlay-lock";

type Filter = "all" | "published" | "enterprise";

type ProjectLabels = {
  close: string;
  published: string;
  internal: string;
  highlights: string;
  architecture: string;
  storeLinks: string;
  copyLink: string;
  linkCopied: string;
};

function syncProjectParam(slug: ProjectSlug | null) {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set("project", slug);
  else url.searchParams.delete("project");
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
}

function StoreLinks({
  project,
  labels,
}: {
  project: Project;
  labels: string;
}) {
  if (!project.links) return null;

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label={labels}>
      {project.links.playStore && (
        <a
          href={project.links.playStore}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Google Play: ${project.title}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elev/70 px-3 py-1.5 text-xs font-medium text-fg-muted transition-colors hover:border-accent/50 hover:text-fg"
        >
          <FaGooglePlay size={12} aria-hidden="true" />
          Google Play
        </a>
      )}
      {project.links.appStore && (
        <a
          href={project.links.appStore}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`App Store: ${project.title}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elev/70 px-3 py-1.5 text-xs font-medium text-fg-muted transition-colors hover:border-accent/50 hover:text-fg"
        >
          <FaAppStoreIos size={13} aria-hidden="true" />
          App Store
        </a>
      )}
    </div>
  );
}

function ShippingArchitecture() {
  const reduce = useReducedMotion();
  const [flavor, setFlavor] = React.useState<"uae" | "iraq">("uae");
  const flavors = {
    uae: {
      name: "UAE",
      build: "flavor: m1_uae",
      regions: "Regions: UAE, Oman",
      modules: "Modules: Tracking, Finance, Sell Your Car (VIN)",
    },
    iraq: {
      name: "Iraq",
      build: "flavor: m1_iraq",
      regions: "Regions: Iraq",
      modules: "Modules: Regional Shipping, Pricing, ARB RTL",
    },
  } as const;
  const active = flavors[flavor];
  const layers = [
    ["01", "Presentation", "BLoC · go_router · 6 ARB Locales"],
    ["02", "Domain", "Use Cases · Pricing & VIN Entities"],
    ["03", "Data", "Dio · GetIt · Token Auth · Dual Env"],
  ];

  return (
    <div dir="ltr" className="flex w-full flex-col gap-5 rounded-xl border border-border bg-bg-elev/50 p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
          ARCHITECTURE
        </span>
        <div className="relative flex rounded-full border border-border bg-bg-card p-0.5">
          {(["uae", "iraq"] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={flavor === id}
              onClick={() => setFlavor(id)}
              className={cn("relative rounded-full px-3 py-1 font-mono text-[10px]", flavor === id ? "text-accent" : "text-fg-subtle hover:text-fg")}
            >
              {flavor === id && <motion.span layoutId="m1-flavor-pill" className="absolute inset-0 rounded-full border border-accent/30 bg-accent-dim" transition={SPRING_PILL} />}
              <span className="relative">{flavors[id].name}</span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={flavor}
          initial={{ opacity: 0, y: reduce ? 0 : 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -4 }}
          transition={{ duration: reduce ? 0.01 : 0.2 }}
          className="flex flex-col gap-1 font-mono text-xs leading-relaxed text-fg-muted"
        >
          <span>{active.build}</span>
          <span>{active.regions}</span>
          <span>{active.modules}</span>
        </motion.div>
      </AnimatePresence>
      <div className="divide-y divide-border border-y border-border">
        {layers.map(([number, title, details]) => (
          <div key={number} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-4">
            <span className="font-mono text-[10px] text-fg-subtle">{number} <span className="text-fg">{title}</span></span>
            <span className="text-xs text-fg-muted">{details}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          ["30d", "Native → Flutter"],
          ["6", "RTL/LTR Locales"],
          ["2", "Build Flavors"],
        ].map(([value, label]) => (
          <div key={label} className="flex flex-col gap-1">
            <span className="font-mono text-lg tabular-nums text-fg">{value}</span>
            <span className="text-[10px] leading-snug text-fg-subtle">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseStudySheet({
  project,
  onClose,
  triggerRef,
  labels,
}: {
  project: Project;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  labels: ProjectLabels;
}) {
  const reduce = useReducedMotion();
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const [copied, setCopied] = React.useState(false);
  const media = projectMedia[project.slug];
  useModalOverlay(true, dialogRef);

  React.useEffect(() => {
    closeRef.current?.focus();
  }, []);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isTopModal(dialogRef.current)) onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  React.useEffect(() => {
    return () => {
      window.requestAnimationFrame(() => {
        const trigger = triggerRef.current;
        if (trigger?.isConnected && !document.querySelector('[role="dialog"]')) trigger.focus();
        triggerRef.current = null;
      });
    };
  }, [triggerRef]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/?project=${project.slug}`,
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in non-secure contexts.
    }
  };

  return (
    <>
      <motion.div
        className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduce ? 0.01 : 0.2 }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/60 backdrop-blur-sm touch-none"
          onClick={onClose}
        />
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          tabIndex={-1}
          initial={{ opacity: 0, y: reduce ? 0 : 48, scale: reduce ? 1 : 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: reduce ? 0 : 32, scale: reduce ? 1 : 0.98 }}
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
          className="relative flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-border-strong bg-bg-card shadow-[0_32px_80px_-24px_rgba(0,0,0,0.6)] sm:rounded-3xl"
        >
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border p-5 sm:p-7">
            <div className="flex min-w-0 items-center gap-3">
              {media && (
                <Image
                  src={media.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-xl border border-border shadow-sm"
                />
              )}
              <div className="flex min-w-0 flex-col gap-1">
                <span
                  className={cn(
                    "inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
                    project.links
                      ? "border-success/40 bg-success/10 text-success"
                      : "border-border bg-bg-elev text-fg-muted",
                  )}
                >
                  {project.links ? (
                    <CheckCircle size={12} weight="fill" aria-hidden="true" />
                  ) : (
                    <DeviceMobile size={12} weight="bold" aria-hidden="true" />
                  )}
                  {project.links ? labels.published : labels.internal}
                </span>
                <h3
                  id="case-study-title"
                  className="truncate font-display text-xl font-bold tracking-[var(--ls-title)] text-fg sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={copyLink}
                aria-label={copied ? labels.linkCopied : labels.copyLink}
                className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-full border border-border text-xs font-medium text-fg-muted transition-colors hover:border-accent/40 hover:text-fg sm:w-auto sm:px-3"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      transition={SPRING_TACTILE}
                      className="inline-flex items-center gap-1.5 text-success"
                    >
                      <Check size={13} weight="bold" aria-hidden="true" />
                      <span className="hidden sm:inline">{labels.linkCopied}</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <LinkSimple size={13} weight="bold" aria-hidden="true" />
                      <span className="hidden sm:inline">{labels.copyLink}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={labels.close}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent/50 hover:text-fg"
              >
                <X size={15} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-6 overflow-y-auto overscroll-contain p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7">
            {project.highlights && project.highlights.length > 0 && (
              <div className="flex flex-col gap-2.5">
                <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                  {labels.highlights}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.highlights.map((highlight) => (
                    <Chip key={highlight}>{highlight}</Chip>
                  ))}
                </div>
              </div>
            )}
            <p className="text-[15px] leading-relaxed text-fg-muted">
              {project.summary}
            </p>
            <div className="flex flex-col gap-3">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                {labels.architecture}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {project.description.map((bullet, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-relaxed text-fg-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-px w-3.5 shrink-0 bg-accent"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
            {project.links && (
              <StoreLinks project={project} labels={labels.storeLinks} />
            )}
          </div>
        </motion.div>
      </motion.div>


    </>
  );
}

export function Projects() {
  const { projects, ui } = useContent();
  const labels = ui.projects;
  const reduce = useReducedMotion();
  const mounted = React.useSyncExternalStore(() => () => {}, () => true, () => false);
  const [filter, setFilter] = React.useState<Filter>("all");
  const [selectedSlug, setSelectedSlug] = React.useState<ProjectSlug | null>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const deepLinkHandled = React.useRef(false);
  const selected = selectedSlug
    ? projects.find((project) => project.slug === selectedSlug) ?? null
    : null;

  React.useEffect(() => {
    if (deepLinkHandled.current) return;
    const slug = new URLSearchParams(window.location.search).get("project");
    const match = projects.find((project) => project.slug === slug);
    if (!match) {
      deepLinkHandled.current = true;
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      deepLinkHandled.current = true;
      setSelectedSlug(match.slug);
    });
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: "auto", block: "start" });
    return () => window.cancelAnimationFrame(frame);
  }, [projects]);

  React.useEffect(() => {
    const onOpenProject = (event: Event) => {
      const { slug } = (event as CustomEvent<{ slug: ProjectSlug }>).detail;
      const match = projects.find((project) => project.slug === slug);
      if (!match) return;
      triggerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setSelectedSlug(match.slug);
      syncProjectParam(match.slug);
      document
        .getElementById("projects")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener(OPEN_PROJECT_EVENT, onOpenProject);
    return () => window.removeEventListener(OPEN_PROJECT_EVENT, onOpenProject);
  }, [projects]);

  const openSheet = (project: Project, trigger: HTMLElement | null) => {
    triggerRef.current = trigger;
    setSelectedSlug(project.slug);
    syncProjectParam(project.slug);
  };

  const closeSheet = React.useCallback(() => {
    setSelectedSlug(null);
    syncProjectParam(null);
  }, []);

  const isPublished = (project: Project) => Boolean(project.links);
  const filtered = projects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "published") return isPublished(project);
    return !isPublished(project);
  });
  const counts: Record<Filter, number> = {
    all: projects.length,
    published: projects.filter(isPublished).length,
    enterprise: projects.filter((project) => !isPublished(project)).length,
  };
  const flagship = projects[0];
  const showFlagship = filtered.includes(flagship);
  const rest = filtered.filter((project) => project !== flagship);
  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: labels.filters.all },
    { id: "published", label: labels.filters.published },
    { id: "enterprise", label: labels.filters.enterprise },
  ];
  const sheetLabels: ProjectLabels = {
    close: labels.close,
    published: labels.filters.published,
    internal: labels.internalApp,
    highlights: labels.highlightsLabel,
    architecture: labels.architectureLabel,
    storeLinks: labels.storeLinksLabel,
    copyLink: labels.copyLink,
    linkCopied: labels.linkCopied,
  };

  return (
    <Section
      id="projects"
      eyebrow={labels.eyebrow}
      title={labels.title}
      description={labels.desc}
    >
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label={labels.filters.all}
      >
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={cn(
              "relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors",
              filter === id ? "text-fg" : "text-fg-muted hover:text-fg",
            )}
          >
            {filter === id && (
              <motion.span
                layoutId="projects-filter-pill"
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

      {showFlagship && (
        <Reveal className="surface-card lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">
          <div className="flex flex-col gap-5 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-dim px-3 py-1 text-[11px] font-semibold text-accent">
                {ui.featured}
              </span>
              {flagship.highlights?.map((highlight) => (
                <Chip key={highlight}>{highlight}</Chip>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {projectMedia[flagship.slug] && (
                <Image
                  src={projectMedia[flagship.slug]!.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-[12px] border border-border shadow-sm"
                />
              )}
              <h3 className="font-display text-2xl font-bold tracking-[var(--ls-title)] text-fg sm:text-3xl">
                {flagship.title}
              </h3>
            </div>
            <p className="max-w-[55ch] text-[15px] leading-relaxed text-fg-muted">
              {flagship.summary}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {flagship.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
              <StoreLinks project={flagship} labels={labels.storeLinksLabel} />
              <button
                type="button"
                onClick={(event) => openSheet(flagship, event.currentTarget)}
                className={buttonVariants("secondary", "h-10 px-4 text-[13px]")}
              >
                {labels.inspect}
                <ArrowUpRight
                  size={13}
                  weight="bold"
                  aria-hidden="true"
                  className="rtl:-scale-x-100"
                />
              </button>
            </div>
          </div>
          <div className="flex items-center border-t border-border p-6 sm:p-8 lg:border-t-0 lg:border-s">
<ShippingArchitecture />
          </div>
        </Reveal>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {rest.map((project, index) => {
          const media = projectMedia[project.slug];
          return (
            <motion.article
              key={`${filter}-${project.title}`}
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduce ? 0.01 : 0.35,
                delay: reduce ? 0 : Math.min(index * 0.05, 0.25),
                ease: EDITORIAL_EASE,
              }}
              className="surface-card group relative flex flex-col gap-4 p-5 sm:p-6 lg:col-span-2"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {media && (
                    <Image
                      src={media.icon}
                      alt=""
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-[10px] border border-border shadow-sm"
                    />
                  )}
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium",
                      isPublished(project)
                        ? "border-success/40 bg-success/10 text-success"
                        : "border-border bg-bg-elev text-fg-muted",
                    )}
                  >
                    {isPublished(project) ? (
                      <CheckCircle size={11} weight="fill" aria-hidden="true" />
                    ) : (
                      <DeviceMobile size={11} weight="bold" aria-hidden="true" />
                    )}
                    {isPublished(project)
                      ? labels.filters.published
                      : labels.internalApp}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(event) => openSheet(project, event.currentTarget)}
                  aria-label={`${labels.inspect}: ${project.title}`}
                  className="inline-flex items-center gap-1 rounded-full text-xs font-medium text-fg-subtle transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
                >
                  {labels.inspect}
                  <ArrowUpRight
                    size={12}
                    weight="bold"
                    aria-hidden="true"
                    className="rtl:-scale-x-100"
                  />
                </button>
              </div>
              <h3 className="font-display text-lg font-bold tracking-[var(--ls-title)] text-fg">
                {project.title}
              </h3>
              <p className="line-clamp-3 text-sm leading-relaxed text-fg-muted">
                {project.summary}
              </p>
              {project.highlights && (
                <div className="flex flex-wrap gap-1.5">
                  {project.highlights.map((highlight) => (
                    <Chip key={highlight}>{highlight}</Chip>
                  ))}
                </div>
              )}
              {project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <Chip key={tag}>{tag}</Chip>
                  ))}
                </div>
              )}
              {project.links && (
                <div className="relative z-10 mt-auto w-fit">
                  <StoreLinks project={project} labels={labels.storeLinksLabel} />
                </div>
              )}
            </motion.article>
          );
        })}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <CaseStudySheet
                key={selected.slug}
                project={selected}
                onClose={closeSheet}
                triggerRef={triggerRef}
                labels={sheetLabels}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </Section>
  );
}
