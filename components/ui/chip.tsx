import * as React from "react";
import { cn } from "@/lib/cn";

export function Chip({
  children,
  className,
  ...rest
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-bg-elev/60 px-2 py-0.5 font-mono text-[11px] text-fg-muted",
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
