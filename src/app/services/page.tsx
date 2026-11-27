import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { addOns, services } from "@/data/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Meta Ads, Google Ads, social media and SEO for online stores and local service businesses. Pricing follows a free audit.",
};

const meta = services[0];
const supporting = [services[1], services[2]];
const seo = services[3];

export default function ServicesPage() {
  return (
    <main className="flex-1 pt-28 pb-24">
      <Container>
        <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Services</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          Everything it takes to turn ad spend into customers.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft">
          Meta ads are where I lead. Google Ads, social media and SEO work alongside them, so every
          channel pushes the same customers toward the same offer.
        </p>

        <section id="meta-ads" className="scroll-mt-28 mt-14 grid gap-6 rounded-[32px] border border-line bg-surface p-6 lg:grid-cols-[1.2fr_0.8fr] lg:p-8">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-accent uppercase">Core service</p>
            <h2 className="mt-3 font-display text-3xl font-semibold">{meta.title}</h2>
            <p className="mt-4 leading-relaxed text-soft">{meta.summary}</p>
            <p className="mt-3 leading-relaxed text-muted">{meta.fit}</p>
            <div className="mt-6 flex flex-wrap gap-8">
              {meta.proof.map((item) => (
                <p key={item.label}>
                  <span className="block font-display text-3xl font-semibold text-accent">{item.value}</span>
                  <span className="text-sm text-muted">{item.label}</span>
                </p>
              ))}
            </div>
            <Link href="/case-studies#banner-world" className="mt-6 inline-block text-sm font-medium text-accent">
              See Meta Ads results →
            </Link>
          </div>
          <div>
            <h3 className="text-sm font-medium text-fg">What’s included</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-soft">
              {meta.included.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="text-accent">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {supporting.map((service) => (
            <section key={service.id} id={service.id} className="scroll-mt-28 rounded-[28px] border border-line bg-surface p-7">
              <h2 className="font-display text-2xl font-semibold">{service.title}</h2>
              <p className="mt-3 leading-relaxed text-soft">{service.summary}</p>
              <ul className="mt-5 space-y-2 text-sm text-muted">
                {service.points.map((point) => (
                  <li key={point}>· {point}</li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-soft">Example: {service.example}</p>
            </section>
          ))}
        </div>

        <section id="seo" className="scroll-mt-28 mt-5 rounded-[28px] border border-line bg-surface p-7">
          <h2 className="font-display text-2xl font-semibold">SEO</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-soft">{seo.summary}</p>
          <ul className="mt-5 grid gap-2 text-sm text-muted sm:grid-cols-2">
            {seo.points.map((point) => (
              <li key={point}>· {point}</li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-soft">Example: {seo.example}</p>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-3xl font-semibold">The pieces that make ads convert.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {addOns.map((item) => (
              <article key={item.title} className="rounded-[24px] border border-line bg-surface p-6">
                <h3 className="font-medium">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[32px] bg-accent p-7 text-bg sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">Pricing follows your free audit.</h2>
            <p className="mt-2 max-w-xl">
              Every account is different. After the audit, you get a clear plan and price before anything starts.
            </p>
          </div>
          <Button href="/contact" variant="secondary" className="border-bg bg-bg text-fg hover:border-bg hover:text-accent">
            Get your free ad audit
          </Button>
        </section>
      </Container>
    </main>
  );
}
