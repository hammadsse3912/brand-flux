import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  layout?: "split" | "center" | "left";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  layout = "split",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  const titleClasses = cn(
    "font-display font-medium text-fg",
    Heading === "h1"
      ? "text-5xl leading-[1.02] sm:text-6xl lg:text-7xl"
      : "text-4xl leading-[1.05] sm:text-5xl lg:text-6xl",
  );

  if (layout === "split") {
    return (
      <div className={cn("grid gap-8 lg:grid-cols-2 lg:gap-16", className)}>
        <div>
          {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
          <Heading className={titleClasses}>{title}</Heading>
        </div>
        {(description || action) && (
          <div className="flex flex-col justify-end gap-6 lg:pt-10">
            {description && (
              <p className="max-w-xl text-lg leading-relaxed text-muted">{description}</p>
            )}
            {action}
          </div>
        )}
      </div>
    );
  }

  const centered = layout === "center";
  return (
    <div className={cn("flex flex-col gap-5", centered && "items-center text-center", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading className={cn(titleClasses, centered && "max-w-4xl")}>{title}</Heading>
      {description && (
        <p className={cn("max-w-2xl text-lg leading-relaxed text-muted")}>{description}</p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
