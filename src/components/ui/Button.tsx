import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn, isExternalUrl } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "accent" | "ink";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  href?: string;
}

export function Button({
  className,
  variant = "default",
  size = "md",
  children,
  href,
  ...props
}: ButtonProps) {
  const base =
    "type-button inline-flex items-center justify-center gap-2 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-40";
  const variants = {
    default: "bg-primary text-on-primary hover:bg-primary-active",
    accent: "bg-primary text-on-primary hover:bg-primary-active",
    outline: "border border-hairline-strong bg-surface text-ink hover:bg-canvas-soft",
    ghost: "bg-transparent text-ink hover:bg-canvas-soft",
    ink: "bg-ink text-canvas hover:bg-ink/90",
  };
  const sizes = {
    sm: "h-10 px-3.5",
    md: "h-10 px-[18px]",
    lg: "h-11 px-5",
  };
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    if (isExternalUrl(href)) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
