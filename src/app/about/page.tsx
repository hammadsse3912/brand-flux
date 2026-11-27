import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { industries, rules, tools } from "@/data/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Faisal Rehman is a performance marketer. He has spent 6+ years running Meta ads for e-commerce brands and local service businesses.",
};

const aboutStats = [
  { value: "6+", label: "years running Meta ads" },
  { value: "1,500+", label: "ad accounts managed" },
  { value: "$3M+", label: "in ad spend managed" },
  { value: "5", label: "countries served most: US, UK, CA, AU, UAE" },
];

export default function AboutPage() {
  return (
    <main className="flex-1 pt-28 pb-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[300px_1fr]">
          <Image
            src="/images/faisal/faisal-rehman.webp"
            alt="Faisal Rehman"
            width={1254}
            height={1254}
            priority
            className="aspect-[4/5] w-full rounded-[28px] object-cover object-top"
          />
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">About</p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              I’m Faisal. I treat your ad spend like my own.
            </h1>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-soft">
              <p>
                I’m a performance marketer. I’ve spent the last 6+ years running Meta ads for e-commerce
                brands and local service businesses across the US, UK, Canada, Australia and the UAE.
              </p>
              <p>
                I started as a direct-response copywriter, and that still shapes how I work: every campaign
                starts with research into what your customers actually say, then turns that into ads they
                can’t scroll past.
              </p>
              <p>
                Today my team and I handle strategy, creative and day-to-day management, so you don’t have
                to. I work best with owners who want honest numbers and a partner who treats their ad spend
                like his own.
              </p>
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-6 border-y border-line py-8 lg:grid-cols-4">
          {aboutStats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-4xl font-semibold text-accent">{stat.value}</dt>
              <dd className="mt-2 text-sm text-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-16">
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">What I believe</p>
          <h2 className="mt-3 font-display text-3xl font-semibold">Three rules every account gets.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {rules.map((rule) => (
              <article key={rule.number} className="rounded-[28px] border border-line bg-surface p-6">
                <p className="text-sm text-accent">{rule.number}</p>
                <h3 className="mt-3 font-display text-xl font-semibold">{rule.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{rule.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Industries</p>
            <h2 className="mt-3 font-display text-3xl font-semibold">Where I’ve done my best work.</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {industries.map((item) => (
                <li key={item} className="rounded-full border border-line px-4 py-2 text-sm text-soft">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Tools</p>
            <h2 className="mt-3 font-display text-3xl font-semibold">What I work in every day.</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {tools.map((item) => (
                <li key={item} className="rounded-full border border-line px-4 py-2 text-sm text-soft">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[32px] bg-accent p-7 text-bg sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">Let’s look at your ads together.</h2>
            <p className="mt-2 max-w-xl">
              Start with a free audit. You’ll know exactly what’s working, what isn’t, and what I’d change first.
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
