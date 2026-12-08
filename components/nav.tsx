"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { CaretDown, Check, GlobeSimple, List, MagnifyingGlass, X } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { personal } from "@/lib/content";
import { useLang, type Lang } from "@/lib/i18n";
import { useContent } from "@/lib/useContent";
import { useWindowScroll } from "@/lib/use-window-scroll";
import { ThemeToggle } from "@/components/theme-toggle";
import { SPRING_PILL } from "@/components/ui/reveal";
import { openCommandPalette } from "@/lib/events";
import { useScrollLock } from "@/lib/use-overlay-lock";

const LANGS: { code: Lang; label: string; native: string }[] = [
  { code: "en", label: "EN", native: "English" },
  { code: "ar", label: "AR", native: "العربية" },
  { code: "ja", label: "JA", native: "日本語" },
  { code: "de", label: "DE", native: "Deutsch" },
];

function LangSwitcher() {
  const { lang, switchTo } = useLang();
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const current = LANGS.find((l) => l.code === lang)!;

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative flex h-9 items-center">
      <button
        type="button"
        aria-label="Select language"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-bg-elev/60 px-3.5 text-[13px] font-medium text-fg-muted transition-colors hover:border-accent/40 hover:text-fg"
      >
        <GlobeSimple size={14} weight="bold" aria-hidden="true" />
        {current.label}
        <motion.span
          className="inline-flex"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <CaretDown size={10} weight="bold" aria-hidden="true" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 500, damping: 36 }}
            className="absolute end-0 top-[calc(100%+8px)] z-50 min-w-[172px] overflow-hidden rounded-2xl border border-border-strong bg-bg-card/95 py-1.5 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          >
            {LANGS.map(({ code, label, native }) => (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={lang === code}
                onClick={() => {
                  switchTo(code);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 px-3.5 py-2 text-start text-[13px] transition-colors hover:bg-accent-dim",
                  lang === code ? "text-accent" : "text-fg-muted",
                )}
              >
                <span className="w-6 font-mono text-[10px] uppercase tracking-[0.12em]">
                  {label}
                </span>
                <span className="flex-1">{native}</span>
                {lang === code && (
                  <Check size={13} weight="bold" aria-hidden="true" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Nav() {
  const { lang, switchTo } = useLang();
  const { navSections, ui } = useContent();
  const { scrollY } = useWindowScroll();
  const pathname = usePathname();
  const shortcutLabel = React.useSyncExternalStore(
    () => () => {},
    () => (/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent) ? "⌘K" : "Ctrl K"),
    () => "⌘K",
  );

  const scrolled = scrollY > 36;
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<string>("home");
  useScrollLock(open);

  React.useEffect(() => {
    if (pathname !== "/") return;
    const observers: IntersectionObserver[] = [];
    navSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [navSections, pathname]);

  // Escape close while mobile drawer is open
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = pathname === "/" ? active : "";

  return (
    <header
      data-print-hide
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-4 transition-[padding] duration-300 sm:px-6",
        scrolled ? "pt-3" : "pt-0",
      )}
    >
      <div
        className={cn(
          "mx-auto flex h-16 w-full items-center justify-between transition-[max-width,border-radius,background-color,border-color,padding,box-shadow] duration-300",
          scrolled
            ? "max-w-5xl rounded-full border border-border-strong/70 bg-bg-card/80 px-4 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.45),inset_0_1px_0_var(--color-specular)] backdrop-blur-xl sm:px-5"
            : "max-w-6xl border-b border-transparent bg-transparent px-2 sm:px-4",
        )}
      >
        <Link href="/#home" aria-label="Home" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/40 bg-accent-dim font-display text-[11px] font-bold tracking-tight text-fg shadow-[inset_0_1px_0_var(--color-specular)]">
            A<span className="text-accent">.</span>
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-[var(--ls-title)] text-fg sm:block">
            {personal.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navSections.map(({ id, label }) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={current === id ? "location" : undefined}
              className={cn(
                "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150",
                current === id ? "text-fg" : "text-fg-muted hover:text-fg",
              )}
            >
              {current === id && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute inset-0 -z-10 rounded-full border border-accent/30 bg-accent-dim"
                  transition={SPRING_PILL}
                />
              )}
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex [&>*]:shrink-0">
          <button
            type="button"
            aria-label={ui.palette.open}
            onClick={openCommandPalette}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-bg-elev/60 px-2.5 text-xs text-fg-muted transition-colors hover:border-accent/50 hover:text-fg"
          >
            <MagnifyingGlass size={13} aria-hidden="true" />
            <kbd className="font-mono text-[10px] tracking-wider text-fg-subtle">
              {shortcutLabel}
            </kbd>
          </button>
          <LangSwitcher />
          <ThemeToggle idPrefix="desktop-theme-pill" />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            aria-label={ui.palette.open}
            onClick={() => {
              setOpen(false);
              openCommandPalette();
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent/50 hover:text-fg"
          >
            <MagnifyingGlass size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent/50 hover:text-fg"
          >
            {open ? (
              <X size={16} weight="bold" aria-hidden="true" />
            ) : (
              <List size={16} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="mx-auto mt-2 max-h-[calc(100dvh-5.5rem)] max-w-5xl overflow-y-auto rounded-2xl border border-border-strong bg-bg-card/95 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 p-3" aria-label="Mobile">
              {navSections.map(({ id, label }, i) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, x: lang === "ar" ? 12 : -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 32, delay: i * 0.04 }}
                >
                  <Link
                    href={`/#${id}`}
                    aria-current={current === id ? "location" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
                      current === id
                        ? "border border-accent/30 bg-accent-dim text-fg"
                        : "border border-transparent text-fg-muted hover:text-fg",
                    )}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-border px-2 pt-3">
                <div className="flex flex-wrap items-center gap-1">
                  {LANGS.map(({ code, label }) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        switchTo(code);
                        setOpen(false);
                      }}
                      className={cn(
                        "rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors",
                        lang === code
                          ? "bg-accent-dim text-accent"
                          : "text-fg-muted hover:text-fg",
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <ThemeToggle idPrefix="mobile-theme-pill" />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
