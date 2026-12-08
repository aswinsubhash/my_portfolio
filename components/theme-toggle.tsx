"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { SPRING_TACTILE } from "@/components/ui/reveal";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, theme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const currentTheme = resolvedTheme ?? theme;
  const isDark = mounted && currentTheme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      dir="ltr"
      aria-label={label}
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "group relative inline-flex h-8 w-14 items-center rounded-full border border-border bg-bg-elev p-1 transition-colors duration-300 hover:border-accent/50",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className="absolute inset-y-1 start-1 flex w-6 items-center justify-center text-amber-500 transition-opacity duration-300 dark:opacity-30"
      >
        <Sun size={12} weight="bold" />
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-y-1 end-1 flex w-6 items-center justify-center text-sky opacity-30 transition-opacity duration-300 dark:opacity-100 dark:text-accent"
      >
        <Moon size={12} weight="bold" />
      </span>
      <motion.span
        aria-hidden="true"
        className="relative z-10 inline-flex h-6 w-6 items-center justify-center rounded-full border border-accent/40 bg-bg-card text-accent shadow-[inset_0_1px_0_var(--color-specular)]"
        animate={{ x: isDark ? 24 : 0 }}
        transition={SPRING_TACTILE}
      >
        <motion.span
          className="absolute"
          animate={{
            opacity: isDark ? 0 : 1,
            rotate: isDark ? -80 : 0,
            scale: isDark ? 0.55 : 1,
          }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <Sun size={13} weight="bold" />
        </motion.span>
        <motion.span
          className="absolute"
          animate={{
            opacity: isDark ? 1 : 0,
            rotate: isDark ? 0 : 80,
            scale: isDark ? 1 : 0.55,
          }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <Moon size={13} weight="bold" />
        </motion.span>
      </motion.span>
    </button>
  );
}
