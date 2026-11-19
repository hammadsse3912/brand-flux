import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = {
  children: ReactNode;
  variant?: "default" | "accent" | "sample";
  className?: string;
};

const variants = {
  default: "border-line bg-surface-2 text-muted",
  accent: "border-accent/30 bg-accent-soft text-accent",
  sample: "border-dashed border-muted/50 bg-bg/70 text-muted backdrop-blur",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SampleBadge({ className }: { className?: string }) {
  return (
    <Badge variant="sample" className={className}>
      Sample content
    </Badge>
  );
}
