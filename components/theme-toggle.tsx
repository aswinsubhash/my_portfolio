"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { SPRING_TACTILE } from "@/components/ui/reveal";
import { useContent } from "@/lib/useContent";

type ThemeToggleProps = {
  className?: string;
  idPrefix?: string;
};

export function ThemeToggle({ className, idPrefix = "theme-pill" }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const { ui } = useContent();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const active = theme ?? "system";
  const options = [
    { id: "system", label: ui.theme.system, Icon: Monitor },
    { id: "light", label: ui.theme.light, Icon: Sun },
    { id: "dark", label: ui.theme.dark, Icon: Moon },
  ] as const;

  return (
    <div
      role="radiogroup"
      aria-label={ui.theme.label}
      dir="ltr"
      className={cn(
        "inline-flex h-8 w-fit items-center gap-0.5 rounded-full border border-border bg-bg-elev/80 p-0.5",
        className,
      )}
      data-print-hide
    >
      {options.map(({ id, label, Icon }) => {
        const selected = mounted && active === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={label}
            title={label}
            onClick={() => setTheme(id)}
            className={cn(
              "relative inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors",
              selected ? "text-accent" : "text-fg-subtle hover:text-fg",
            )}
          >
            {selected && (
              <motion.span
                aria-hidden="true"
                layoutId={idPrefix}
                transition={SPRING_TACTILE}
                className="absolute inset-0 rounded-full border border-accent/35 bg-bg-card shadow-[inset_0_1px_0_var(--color-specular)]"
              />
            )}
            <Icon className="relative z-10" size={14} weight="bold" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
