"use client";

import * as React from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  Copy,
  DeviceMobile,
  FileText,
  Hash,
  MagnifyingGlass,
  Moon,
  Sun,
  Monitor,
} from "@phosphor-icons/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { useTheme } from "next-themes";
import { useContent } from "@/lib/useContent";
import { useLang, type Lang } from "@/lib/i18n";
import { OPEN_PALETTE_EVENT, openProjectCaseStudy, openResumePreview } from "@/lib/events";
import { projectMedia, type ProjectSlug } from "@/lib/content";
import { cn } from "@/lib/cn";
import { useModalOverlay } from "@/lib/use-overlay-lock";
import { SPRING_TACTILE } from "@/components/ui/reveal";

type Group = "sections" | "projects" | "actions" | "preferences";
type CommandAction =
  | { type: "section"; id: string }
  | { type: "project"; slug: ProjectSlug }
  | { type: "resume" }
  | { type: "email" }
  | { type: "github" }
  | { type: "linkedin" }
  | { type: "theme"; theme: "system" | "light" | "dark" }
  | { type: "language"; lang: Lang };
type Command = {
  id: string;
  group: Group;
  label: string;
  subtitle?: string;
  keywords?: string;
  icon?: React.ReactNode;
  image?: string;
  badge?: string;
  selected?: boolean;
  action: CommandAction;
};

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "ja", label: "日本語" },
  { code: "de", label: "Deutsch" },
];
const RUN_COMMAND_EVENT = "portfolio:run-command";
const CLOSE_PALETTE_EVENT = "portfolio:close-palette";

export function CommandPalette() {
  const { personal, projects, navSections, ui } = useContent();
  const { lang, switchTo } = useLang();
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [copied, setCopied] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const dialogRef = React.useRef<HTMLElement>(null);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);
  useModalOverlay(open, dialogRef);

  const close = React.useCallback((restoreFocus = true) => {
    if (!restoreFocus) previousFocusRef.current = null;
    setOpen(false);
    setQuery("");
  }, []);
  const show = React.useCallback(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }, []);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) close();
        else show();
      }
    };
    const onOpen = () => show();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, [close, open, show]);

  React.useEffect(() => {
    if (!open) {
      const focusTarget = previousFocusRef.current;
      if (focusTarget) {
        window.requestAnimationFrame(() => {
          focusTarget.focus();
          if (previousFocusRef.current === focusTarget) previousFocusRef.current = null;
        });
      } else {
        previousFocusRef.current = null;
      }
      return;
    }
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [open]);

  const copyEmail = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }, [personal.email]);

  const dispatchCommand = (command: Command) => {
    window.dispatchEvent(new CustomEvent(RUN_COMMAND_EVENT, { detail: command }));
  };
  const dispatchClose = () => window.dispatchEvent(new Event(CLOSE_PALETTE_EVENT));

  const commands: Command[] = [
    ...navSections.map((section) => ({
      id: `section-${section.id}`,
      group: "sections" as const,
      label: section.label,
      subtitle: `#${section.id}`,
      keywords: section.id,
      icon: <Hash size={15} />,
      action: { type: "section" as const, id: section.id },
    })),
    ...projects.map((project) => ({
      id: `project-${project.slug}`,
      group: "projects" as const,
      label: project.title,
      subtitle: project.summary,
      keywords: `${project.slug} ${project.tags.join(" ")}`,
      image: projectMedia[project.slug]?.icon,
      action: { type: "project" as const, slug: project.slug },
    })),
    {
      id: "resume",
      group: "actions",
      label: ui.palette.previewResume,
      keywords: "resume pdf cv",
      icon: <FileText size={16} />,
      action: { type: "resume" as const },
    },
    {
      id: "email",
      group: "actions",
      label: copied ? ui.palette.emailCopied : ui.palette.copyEmail,
      subtitle: personal.email,
      keywords: "copy email contact",
      icon: copied ? <Check size={16} className="text-success" /> : <Copy size={16} />,
      action: { type: "email" as const },
    },
    {
      id: "github",
      group: "actions",
      label: "GitHub",
      subtitle: personal.github,
      icon: <FaGithub size={15} />,
      action: { type: "github" as const },
    },
    {
      id: "linkedin",
      group: "actions",
      label: "LinkedIn",
      subtitle: personal.linkedin,
      icon: <FaLinkedinIn size={14} />,
      action: { type: "linkedin" as const },
    },
    ...(
      [
        { id: "system", label: ui.theme.system, icon: <Monitor size={16} /> },
        { id: "light", label: ui.theme.light, icon: <Sun size={16} /> },
        { id: "dark", label: ui.theme.dark, icon: <Moon size={16} /> },
      ] as const
    ).map((choice) => ({
      id: `theme-${choice.id}`,
      group: "preferences" as const,
      label: choice.label,
      subtitle: ui.theme.label,
      keywords: `theme ${choice.id}`,
      icon: choice.icon,
      selected: (theme ?? "system") === choice.id,
      action: { type: "theme" as const, theme: choice.id },
    })),
    ...LANGUAGES.map((language) => ({
      id: `language-${language.code}`,
      group: "preferences" as const,
      label: language.label,
      subtitle: language.code.toUpperCase(),
      keywords: "language " + language.code,
      badge: language.code.toUpperCase(),
      selected: lang === language.code,
      action: { type: "language" as const, lang: language.code },
    })),
  ];

  const executeCommand = React.useCallback((command: Command) => {
    const action = command.action;
    if (action.type === "section") {
      close();
      if (pathname === "/") {
        document.getElementById(action.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        router.push(`/#${action.id}`);
      }
    } else if (action.type === "project") {
      if (pathname === "/") {
        close(false);
        window.requestAnimationFrame(() => openProjectCaseStudy(action.slug));
      } else {
        close();
        router.push(`/?project=${action.slug}`);
      }
    } else if (action.type === "resume") {
      close(false);
      window.requestAnimationFrame(openResumePreview);
    } else if (action.type === "email") {
      void copyEmail();
    } else if (action.type === "github") {
      close();
      window.open(personal.github, "_blank", "noopener,noreferrer");
    } else if (action.type === "linkedin") {
      close();
      window.open(personal.linkedin, "_blank", "noopener,noreferrer");
    } else if (action.type === "theme") {
      setTheme(action.theme);
      close();
    } else {
      switchTo(action.lang);
      close();
    }
  }, [close, copyEmail, pathname, personal.github, personal.linkedin, router, setTheme, switchTo]);

  React.useEffect(() => {
    const onRunCommand = (event: Event) => {
      const command = (event as CustomEvent<Command>).detail;
      if (command) executeCommand(command);
    };
    const onClose = () => close();
    window.addEventListener(RUN_COMMAND_EVENT, onRunCommand);
    window.addEventListener(CLOSE_PALETTE_EVENT, onClose);
    return () => {
      window.removeEventListener(RUN_COMMAND_EVENT, onRunCommand);
      window.removeEventListener(CLOSE_PALETTE_EVENT, onClose);
    };
  }, [close, executeCommand]);

  const filtered = commands.filter((command) => {
    const haystack = `${command.label} ${command.subtitle ?? ""} ${command.keywords ?? ""}`.toLocaleLowerCase();
    return haystack.includes(query.trim().toLocaleLowerCase());
  });
  const safeIndex = Math.min(activeIndex, Math.max(filtered.length - 1, 0));

  React.useEffect(() => {
    if (open) document.getElementById(`command-item-${safeIndex}`)?.scrollIntoView({ block: "nearest" });
  }, [open, safeIndex]);

  const onDialogKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
    if (event.key === "Escape") {
      event.preventDefault();
      dispatchClose();
    } else if (event.key === "ArrowDown" && filtered.length) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % filtered.length);
    } else if (event.key === "ArrowUp" && filtered.length) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter" && event.target === inputRef.current) {
      event.preventDefault();
      const command = filtered[safeIndex];
      if (command) dispatchCommand(command);
    }
  };

  const groups: Group[] = ["sections", "projects", "actions", "preferences"];
  let itemIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-print-hide="true"
          className="fixed inset-0 z-[85] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            aria-hidden="true"
            onClick={dispatchClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm touch-none"
          />
          <motion.section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={ui.palette.label}
            tabIndex={-1}
            onKeyDown={onDialogKeyDown}
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={SPRING_TACTILE}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border-strong bg-bg-card/95 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5 sm:px-5">
              <MagnifyingGlass size={18} className="shrink-0 text-accent" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                placeholder={ui.palette.placeholder}
                aria-label={ui.palette.label}
                aria-controls="command-list"
                className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg-subtle"
              />
              <button
                type="button"
                onClick={dispatchClose}
                className="rounded-md border border-border px-1.5 py-0.5 font-mono text-[10px] text-fg-subtle hover:text-fg"
              >
                ESC
              </button>
            </div>
            <div id="command-list" role="listbox" aria-label={ui.palette.label} className="max-h-[55dvh] overflow-y-auto overscroll-contain p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-fg-muted">{ui.palette.empty}</p>
              ) : (
                groups.map((group) => {
                  const items = filtered.filter((command) => command.group === group);
                  if (!items.length) return null;
                  return (
                    <div key={group} className="py-1">
                      <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
                        {ui.palette.groups[group]}
                      </p>
                      {items.map((command) => {
                        itemIndex += 1;
                        const index = itemIndex;
                        const active = index === safeIndex;
                        const selected = Boolean(command.selected);
                        return (
                          <button
                            id={`command-item-${index}`}
                            key={command.id}
                            type="button"
                            role="option"
                            aria-selected={active}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => dispatchCommand(command)}
                            className={cn(
                              "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors",
                              active ? "bg-accent-dim text-fg" : "text-fg-muted hover:bg-bg-elev",
                            )}
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-elev text-fg-subtle">
                              {command.image ? (
                                <Image src={command.image} alt="" width={20} height={20} className="rounded-md" />
                              ) : command.icon ? (
                                command.icon
                              ) : command.badge ? (
                                <span className="font-mono text-[11px] font-semibold uppercase text-fg-muted">
                                  {command.badge}
                                </span>
                              ) : command.group === "projects" ? (
                                <DeviceMobile size={16} aria-hidden="true" />
                              ) : null}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-medium">{command.label}</span>
                              {command.subtitle && (
                                <span className="block truncate text-xs text-fg-subtle">{command.subtitle}</span>
                              )}
                            </span>
                            {selected && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>
            <div className="flex items-center gap-4 border-t border-border px-4 py-2.5 font-mono text-[10px] text-fg-subtle sm:px-5">
              <span><kbd className="rounded border border-border px-1">↑↓</kbd> {ui.palette.hints.navigate}</span>
              <span><kbd className="rounded border border-border px-1">↵</kbd> {ui.palette.hints.select}</span>
              <span><kbd className="rounded border border-border px-1">esc</kbd> {ui.palette.hints.close}</span>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
