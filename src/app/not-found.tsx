import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="relative flex flex-1 items-center overflow-hidden bg-glow pt-32 pb-24">
      <Container className="relative flex flex-col items-center text-center">
        <Eyebrow>Error 404</Eyebrow>
        <p
          aria-hidden
          className="mt-6 font-display text-[9rem] leading-none font-semibold tracking-tighter text-outline-accent sm:text-[14rem]"
        >
          404
        </p>
        <h1 className="mt-6 font-display text-3xl font-medium sm:text-4xl">
          This page isn&apos;t in the campaign.
        </h1>
        <p className="mt-4 max-w-md text-muted">
          The link may be broken or the page may have moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" withArrow>
            Back to home
          </Button>
          <Button href="/case-studies" variant="secondary">
            View case studies
          </Button>
        </div>
      </Container>
    </main>
  );
}
