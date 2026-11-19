import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.18em] text-muted uppercase",
        className,
      )}
    >
      <span aria-hidden className="grid grid-cols-2 gap-0.5">
        <span className="size-1 rounded-[1px] bg-accent" />
        <span className="size-1 rounded-[1px] bg-accent/50" />
        <span className="size-1 rounded-[1px] bg-accent/50" />
        <span className="size-1 rounded-[1px] bg-accent" />
      </span>
      {children}
    </p>
  );
}
