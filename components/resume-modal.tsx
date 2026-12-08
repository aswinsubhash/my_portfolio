"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowSquareOut, DownloadSimple, X } from "@phosphor-icons/react";
import { useContent } from "@/lib/useContent";
import { OPEN_RESUME_EVENT } from "@/lib/events";
import { buttonVariants } from "@/components/ui/button";
import { SPRING_TACTILE } from "@/components/ui/reveal";
import { isTopModal, useModalOverlay } from "@/lib/use-overlay-lock";

export function ResumeModal() {
  const { personal, ui } = useContent();
  const reduce = useReducedMotion();
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const dialogRef = React.useRef<HTMLElement>(null);
  useModalOverlay(open, dialogRef);

  const close = React.useCallback(() => setOpen(false), []);

  React.useEffect(() => {
    const onOpen = () => {
      if (window.matchMedia("(max-width: 639px), (pointer: coarse)").matches) {
        window.open(personal.resume, "_blank", "noopener,noreferrer");
        return;
      }
      triggerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
    };
    window.addEventListener(OPEN_RESUME_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_RESUME_EVENT, onOpen);
  }, [personal.resume]);

  React.useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isTopModal(dialogRef.current)) close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    };
  }, [close, open]);

  const filename = personal.resume.split("/").pop();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-print-hide="true"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            aria-hidden="true"
            onClick={close}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm touch-none"
          />
          <motion.section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            tabIndex={-1}
            initial={reduce ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={SPRING_TACTILE}
            className="relative flex h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border-strong bg-bg-card shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)]"
          >
            <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
              <div className="flex min-w-0 flex-col">
                <h2 id="resume-modal-title" className="text-sm font-semibold text-fg">
                  {ui.resumeModal.title}
                </h2>
                {filename && (
                  <span className="truncate font-mono text-[10px] text-fg-subtle">
                    {filename}
                  </span>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={personal.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants("secondary", "h-9 px-3 text-xs")}
                >
                  <ArrowSquareOut size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">{ui.resumeModal.openTab}</span>
                </a>
                <a
                  href={personal.resume}
                  download
                  className={buttonVariants("primary", "h-9 px-4 text-xs")}
                >
                  <DownloadSimple size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">{ui.resumeModal.download}</span>
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  aria-label={ui.resumeModal.close}
                  onClick={close}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent/50 hover:text-fg"
                >
                  <X size={15} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </header>
            <iframe
              src={`${personal.resume}#toolbar=0&view=FitH`}
              title={ui.resumeModal.title}
              className="h-full w-full flex-1 bg-white"
            />
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
