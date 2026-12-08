"use client";

import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { ArrowUp } from "@phosphor-icons/react";
import { useContent } from "@/lib/useContent";
import { Magnetic } from "@/components/ui/magnetic";

export function Footer() {
  const { personal, ui } = useContent();
  const year = new Intl.DateTimeFormat("en", { year: "numeric" }).format(new Date());

  return (
    <footer className="relative border-t border-border bg-bg">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent"
      />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-accent/40 bg-accent-dim font-display text-[10px] font-bold text-fg">
              A<span className="text-accent">.</span>
            </span>
            <p className="text-sm text-fg-subtle">
              © {year} {personal.name}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {[
              { href: personal.github, label: "GitHub", icon: <FaGithub size={14} /> },
              { href: personal.linkedin, label: "LinkedIn", icon: <FaLinkedinIn size={13} /> },
            ].map(({ href, label, icon }) => (
              <Magnetic key={label} strength={5}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <span aria-hidden="true">{icon}</span>
                </a>
              </Magnetic>
            ))}
            <Magnetic strength={5}>
              <button
                type="button"
                aria-label={ui.footer.backToTop}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-elev/60 text-fg-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <ArrowUp size={14} weight="bold" aria-hidden="true" />
              </button>
            </Magnetic>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-border pt-5 sm:justify-start">
          <Link
            href="/privacy"
            className="text-xs text-fg-subtle transition-colors hover:text-accent"
          >
            {ui.footer.privacy}
          </Link>
          <Link
            href="/terms"
            className="text-xs text-fg-subtle transition-colors hover:text-accent"
          >
            {ui.footer.terms}
          </Link>
        </div>
      </div>
    </footer>
  );
}
