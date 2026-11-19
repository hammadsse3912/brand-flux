import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

type SectionProps = ComponentProps<"section"> & {
  containerClassName?: string;
};

export function Section({ className, containerClassName, children, ...props }: SectionProps) {
  return (
    <section className={cn("relative py-20 sm:py-28", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
