import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Shot } from "@/components/site/Shot";
import { VideoCard } from "@/components/site/VideoCard";
import { caseStudies, googleResults, moreResults, reviews, videos } from "@/data/content";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Meta Ads, Google Ads and SEO results with the Ads Manager screenshots behind the numbers. Campaign names are hidden.",
};

const mike = videos.find((video) => video.id === "mike");

export default function CaseStudiesPage() {
  return (
    <main className="flex-1 pt-28 pb-24">
      <Container>
        <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Case studies</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          Results you can check, screenshot by screenshot.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft">
          Each case study shows the Ads Manager screenshot behind its numbers. Campaign names are blurred
          to protect client privacy.
        </p>

        <div className="mt-14 space-y-8">
          {caseStudies.map((study) => (
            <article key={study.id} id={study.id} className="scroll-mt-28 rounded-[32px] border border-line bg-surface p-6 sm:p-8">
              <p className="text-xs text-muted">{study.eyebrow}</p>
              <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold sm:text-4xl">{study.title}</h2>
              <dl className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
                {study.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-display text-2xl font-semibold text-accent sm:text-3xl">{stat.value}</dt>
                    <dd className="mt-1 text-sm text-muted">{stat.label}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_280px]">
                <div className="space-y-6 text-sm leading-relaxed text-soft">
                  <div>
                    <h3 className="text-fg">The challenge</h3>
                    <p className="mt-2">{study.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-fg">Our strategy</h3>
                    <ul className="mt-2 space-y-2">
                      {study.strategy.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-fg">What we did</h3>
                    <ul className="mt-2 space-y-2">
                      {study.did.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {study.ads.map((ad) => (
                    <Shot key={ad.src} src={ad.src} alt={ad.alt} width={ad.width} height={ad.height} className="rounded-2xl" />
                  ))}
                </div>
              </div>
              <figure className="mt-8">
                <div className="overflow-hidden rounded-2xl border border-line bg-white">
                  <Shot src={study.results.src} alt={study.results.alt} width={study.results.width} height={study.results.height} />
                </div>
                <figcaption className="mt-3 text-xs text-muted">{study.results.caption}</figcaption>
              </figure>
              {"videoId" in study && mike ? (
                <div className="mt-8 max-w-sm">
                  <VideoCard {...mike} />
                </div>
              ) : null}
            </article>
          ))}
        </div>

        <section className="mt-16">
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">More results</p>
          <h2 className="mt-3 font-display text-3xl font-semibold">Across industries and countries.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {moreResults.map((item) => (
              <article key={item.value} className="rounded-[24px] border border-line bg-surface p-6">
                <p className="font-display text-2xl font-semibold text-accent">{item.value}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.label}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="google-ads" className="scroll-mt-28 mt-16">
          <h2 className="font-display text-3xl font-semibold">Found by people already searching</h2>
          <div id="seo" className="mt-8 grid gap-5 md:grid-cols-2">
            {googleResults.map((item) => (
              <article key={item.id} className="rounded-[28px] border border-line bg-surface p-5">
                <p className="text-xs text-muted">{item.eyebrow}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-accent">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-soft">{item.detail}</p>
                <div className="mt-5 space-y-3">
                  {item.images.map((image) => (
                    <div key={image.src} className="overflow-hidden rounded-2xl border border-line bg-white">
                      <Shot src={image.src} alt={image.alt} width={image.width} height={image.height} />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="reviews" className="scroll-mt-28 mt-16">
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Client reviews</p>
          <h2 className="mt-3 font-display text-3xl font-semibold">5 stars, and they keep coming back.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((review) => (
              <figure key={review.src}>
                <Shot src={review.src} alt={review.alt} width={review.width} height={review.height} className="rounded-2xl bg-white" />
                {review.translation ? (
                  <figcaption className="mt-3 text-sm leading-relaxed text-muted">{review.translation}</figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[32px] bg-accent p-7 text-bg sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">Want numbers like these on your account?</h2>
            <p className="mt-2 max-w-xl">Start with a free audit. You’ll see what’s working, what isn’t, and what I’d change first.</p>
          </div>
          <Button href="/contact" variant="secondary" className="border-bg bg-bg text-fg hover:border-bg hover:text-accent">
            Get your free ad audit
          </Button>
        </section>
      </Container>
    </main>
  );
}
