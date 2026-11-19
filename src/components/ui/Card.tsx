import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentProps<"div"> & {
  interactive?: boolean;
};

export function Card({ className, interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-card border border-line bg-surface",
        "bg-[radial-gradient(120%_80%_at_0%_0%,rgb(183_255_69/0.06),transparent_60%)]",
        interactive &&
          "transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent/50",
        className,
      )}
      {...props}
    />
  );
}
