import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="BrandFlux home" className={cn("inline-flex items-center", className)}>
      <Image
        src="/images/logo/brandflux-logo.png"
        alt="BrandFlux"
        width={1800}
        height={321}
        priority
        className="h-7 w-auto sm:h-8"
      />
    </Link>
  );
}
