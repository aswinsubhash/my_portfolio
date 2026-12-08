import * as React from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant?: Variant;
    href?: string;
  };

const variants: Record<Variant, string> = {
  primary:
    "bg-accent-strong text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-accent-hover",
  secondary:
    "border border-border-strong bg-bg-card/80 text-fg hover:border-accent/50 hover:bg-bg-elev",
  ghost: "text-fg-muted hover:text-fg hover:bg-bg-elev/70",
};

export function buttonVariants(variant: Variant = "primary", className?: string) {
  return cn(
    "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]",
    variants[variant],
    className,
  );
}

export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  Props
>(function Button({ variant = "primary", className, href, ...rest }, ref) {
  const classes = buttonVariants(variant, className);

  if (href) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...rest}
      />
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      {...rest}
    />
  );
});
