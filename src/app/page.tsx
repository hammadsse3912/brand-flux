import Image from "next/image";
import { Badge, SampleBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

// Temporary component preview — replaced by the real homepage in Phase 3.
export default function HomePage() {
  return (
    <main className="flex-1 pt-18">
      <Section className="bg-glow">
        <SectionHeading
          as="h1"
          eyebrow="Design system preview"
          title={
            <>
              Performance marketing <span className="text-outline">that grows</span>{" "}
              <span className="text-accent">brands.</span>
            </>
          }
          description="Phase 2 preview of BrandFlux tokens and shared components. This page is replaced by the full homepage in Phase 3."
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" withArrow>
                Primary button
              </Button>
              <Button href="/portfolio" variant="secondary">
                Secondary
              </Button>
              <Button href="/about" variant="ghost" withArrow>
                Ghost
              </Button>
            </div>
          }
        />
      </Section>

      <Section className="border-t border-line">
        <SectionHeading
          layout="center"
          eyebrow="Cards"
          title="Services overview"
          description="Centered heading layout with interactive cards."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {services.map(({ slug, number, title, summary, icon: Icon }) => (
            <Card key={slug} interactive className="p-8">
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="font-display text-5xl font-semibold text-outline opacity-40">
                  {number}
                </span>
              </div>
              <h3 className="mt-10 font-display text-2xl font-medium">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{summary}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-t border-line">
        <SectionHeading layout="left" eyebrow="Badges & imagery" title="Supporting elements" />
        <div className="mt-8 flex flex-wrap gap-3">
          <Badge>Default</Badge>
          <Badge variant="accent">Meta Ads</Badge>
          <SampleBadge />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {["project-meta", "project-google", "project-social"].map((name) => (
            <Card key={name} className="aspect-[3/2]">
              <Image
                src={`/images/placeholders/${name}.svg`}
                alt=""
                fill
                unoptimized
                className="object-cover"
              />
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}
