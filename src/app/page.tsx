import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/site/FaqList";
import { Shot } from "@/components/site/Shot";
import { VideoCard } from "@/components/site/VideoCard";
import {
  auditChecks,
  googleResults,
  homeCaseStudies,
  processSteps,
  recentResults,
  reviews,
  services,
  stats,
  videos,
} from "@/data/content";

const meta = services[0];

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="bg-glow pt-28 pb-16 sm:pt-32">
        <Container className="grid items-start gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">
              Performance marketer · 6+ years
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Turn your ad spend into <span className="text-accent">customers you can count.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft">
              I’m Faisal Rehman, a performance marketer. My team and I run Meta Ads, Google Ads and SEO
              for online stores and local service businesses across the US, UK, Canada, Australia and the
              UAE, and we measure everything by leads and sales, not clicks.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact">Get your free ad audit</Button>
              <Button href="#client-results" variant="secondary">
                See client results
              </Button>
            </div>
          </div>
          <aside className="rounded-[28px] border border-line bg-surface p-6">
            <p className="text-xs font-medium tracking-[0.16em] text-muted uppercase">Recent client results</p>
            <ul className="mt-4 divide-y divide-line">
              {recentResults.map((item) => (
                <li key={item.client}>
                  <Link href={item.href} className="flex items-center justify-between gap-4 py-3">
                    <span>
                      <span className="block text-sm text-fg">{item.client}</span>
                      <span className="text-xs text-muted">{item.channel}</span>
                    </span>
                    <span className="text-right text-sm font-semibold text-accent">{item.value}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      <section className="border-y border-line bg-surface-2">
        <Container className="grid grid-cols-2 gap-8 py-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl font-semibold text-accent">{stat.value}</p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Who I work with</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-4xl">
            Two kinds of business. One way of working.
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Link href="/case-studies#banner-world" className="rounded-[28px] border border-line bg-surface p-7">
              <p className="text-xs text-muted">For e-commerce brands</p>
              <h3 className="mt-3 font-display text-2xl font-semibold">I run an online store</h3>
              <p className="mt-3 leading-relaxed text-muted">
                More sales at a profit. Product-category ads, offer testing and retargeting built around
                your real purchase data.
              </p>
              <p className="mt-5 text-sm font-medium text-accent">See e-commerce results →</p>
            </Link>
            <Link href="/case-studies#7-diamond-builders" className="rounded-[28px] border border-line bg-surface p-7">
              <p className="text-xs text-muted">For home services, clinics and local businesses</p>
              <h3 className="mt-3 font-display text-2xl font-semibold">I run a local service business</h3>
              <p className="mt-3 leading-relaxed text-muted">
                A steady flow of quote requests and bookings from people in your service area, at a cost
                your jobs can carry.
              </p>
              <p className="mt-5 text-sm font-medium text-accent">See local business results →</p>
            </Link>
          </div>
        </Container>
      </section>

      <section id="client-results" className="scroll-mt-24 bg-surface-2 py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Client results</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Real accounts. Real numbers.</h2>
            </div>
            <Link href="/case-studies" className="text-sm font-medium text-accent">
              All case studies →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {homeCaseStudies.map((study) => (
              <article key={study.id} className="rounded-[28px] border border-line bg-surface p-5">
                <div className="grid gap-5 sm:grid-cols-[148px_1fr]">
                  <div className="relative h-56 overflow-hidden rounded-2xl bg-black">
                    <Image
                      src={study.image}
                      alt={study.alt}
                      fill
                      sizes="148px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-muted">{study.eyebrow}</p>
                    <p className="mt-3 font-display text-4xl font-semibold text-accent">{study.stat}</p>
                    <p className="mt-3 text-sm leading-relaxed text-soft">{study.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
                      <Link href={`/case-studies#${study.id}`} className="text-accent">
                        Read the case study →
                      </Link>
                      {study.watch ? (
                        <a href="#videos" className="text-fg">
                          Watch Mike’s story
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Google Ads & SEO results</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-4xl">
            Beyond Meta: found when they search.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {googleResults.map((item) => (
              <article key={item.id} className="rounded-[28px] border border-line bg-surface p-5">
                <p className="text-xs text-muted">{item.eyebrow}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-accent">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-soft">{item.body}</p>
                <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
                  <Shot src={item.images[0].src} alt={item.images[0].alt} width={item.images[0].width} height={item.images[0].height} />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface-2 py-20">
        <Container>
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Services</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold sm:text-4xl">
            Led by Meta ads. Backed by everything around them.
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <article className="rounded-[28px] bg-accent p-7 text-bg lg:col-span-1">
              <p className="text-xs font-medium tracking-[0.14em] uppercase">Core service</p>
              <h3 className="mt-4 font-display text-3xl font-semibold">{meta.title}</h3>
              <p className="mt-3 leading-relaxed">{meta.summary}</p>
              <Link href="/services#meta-ads" className="mt-6 inline-block text-sm font-semibold">
                How it works →
              </Link>
            </article>
            {[services[1], services[2]].map((service) => (
              <article key={service.id} className="rounded-[28px] border border-line bg-surface p-7">
                <h3 className="font-display text-2xl font-semibold">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{service.summary}</p>
              </article>
            ))}
          </div>
          <article className="mt-5 rounded-[28px] border border-line bg-surface p-7">
            <p className="text-xs font-medium tracking-[0.14em] text-accent uppercase">SEO</p>
            <p className="mt-3 max-w-3xl text-soft">{services[3].summary}</p>
          </article>
          <ul className="mt-6 flex flex-wrap gap-2">
            {["Ad creative & UGC", "Landing pages & funnels", "Tracking setup (Pixel, CAPI, GA4)", "CRM & automation", "Email & SMS for e-commerce"].map(
              (item) => (
                <li key={item} className="rounded-full border border-line px-4 py-2 text-sm text-soft">
                  {item}
                </li>
              ),
            )}
          </ul>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">How I work</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Research first. Ads second.</h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <li key={step.number} className="border-t border-line pt-5">
                <p className="text-sm text-accent">{step.number}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-surface-2 py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[280px_1fr]">
          <Image
            src="/images/faisal/faisal-rehman.webp"
            alt="Faisal Rehman"
            width={1254}
            height={1254}
            className="aspect-square w-full rounded-[28px] object-cover"
          />
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Meet Faisal</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">The person behind your ads.</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-soft">
              I started as a direct-response copywriter, and that still shapes how I work: every campaign
              starts with research into what your customers actually say.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-soft">
              I lead the strategy on every account myself. My team handles the build, creative and day-to-day
              management, so you get senior thinking without agency layers.
            </p>
            <Link href="/about" className="mt-6 inline-block text-sm font-medium text-accent">
              More about me →
            </Link>
          </div>
        </Container>
      </section>

      <section id="videos" className="scroll-mt-24 py-20">
        <Container>
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Hear it from clients</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">In their own words.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {videos.map((video) => (
              <VideoCard key={video.id} {...video} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface-2 py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Client reviews</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                5 stars, and they keep coming back.
              </h2>
            </div>
            <Link href="/case-studies#reviews" className="text-sm font-medium text-accent">
              Read all reviews →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {reviews.slice(0, 3).map((review) => (
              <Shot
                key={review.src}
                src={review.src}
                alt={review.alt}
                width={review.width}
                height={review.height}
                className="rounded-2xl bg-white"
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid gap-8 rounded-[32px] border border-line bg-surface p-7 lg:grid-cols-2 lg:p-10">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Free Meta ads audit</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                Find out what’s holding your ads back.
              </h2>
              <p className="mt-4 leading-relaxed text-soft">
                I’ll go through your ad account the way I would for a paying client, then send you a
                plain-English report with the fixes that matter most. No obligation.
              </p>
              <Button href="/contact" className="mt-6">
                Book your free audit
              </Button>
              <p className="mt-3 text-xs text-muted">Report delivered within 48 hours</p>
            </div>
            <ul className="space-y-3 text-sm text-soft">
              {auditChecks.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="text-accent">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Questions owners ask first.</h2>
          <div className="mt-8">
            <FaqList />
          </div>
        </Container>
      </section>
    </main>
  );
}
