"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { useContent } from "@/lib/useContent";

export default function NotFound() {
  const { ui } = useContent();

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center px-6 py-24">
      <div className="hero-ambient-glow pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto flex w-full max-w-lg flex-col gap-6 text-center">
        <p className="eyebrow justify-center">404</p>
        <h1 className="font-display text-4xl font-bold tracking-[var(--ls-title)] text-fg sm:text-5xl">
          {ui.notFound.title}
        </h1>
        <p className="mx-auto max-w-md text-pretty text-[15px] leading-relaxed text-fg-muted">
          {ui.notFound.desc}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/" className={buttonVariants("primary")}>
            {ui.notFound.home}
          </Link>
          <Link href="/#contact" className={buttonVariants("secondary")}>
            {ui.notFound.contact}
          </Link>
        </div>
      </div>
    </div>
  );
}
