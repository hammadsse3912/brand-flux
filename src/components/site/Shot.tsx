import Image from "next/image";
import { cn } from "@/lib/utils";

type ShotProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
};

export function Shot({ src, alt, width, height, className, priority = false }: ShotProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes="(min-width: 1024px) 720px, 100vw"
      className={cn("h-auto w-full", className)}
    />
  );
}
