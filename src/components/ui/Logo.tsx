import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="BrandFlux home"
      className={cn(
        "inline-flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-fg",
        className,
      )}
    >
      <span aria-hidden className="relative grid size-8 place-items-center rounded-lg bg-accent">
        <span className="absolute inset-1.5 rounded-sm border-2 border-bg" />
        <span className="size-1.5 rounded-full bg-bg" />
      </span>
      <span>
        Brand<span className="text-accent">Flux</span>
      </span>
    </Link>
  );
}
