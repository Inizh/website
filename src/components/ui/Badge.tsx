import { cn } from "@/lib/utils";

interface BadgeProps {
  children: string;
  variant?: "default" | "outline" | "accent";
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "type-eyebrow inline-flex items-center rounded-full px-2.5 py-1 text-ink",
        variant === "outline"
          ? "border border-hairline bg-transparent"
          : "bg-surface-strong",
      )}
    >
      {children}
    </span>
  );
}
