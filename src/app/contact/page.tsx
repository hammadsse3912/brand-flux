import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ContactForm } from "@/components/site/ContactForm";
import { siteConfig, socialLinks } from "@/config/site";
import { contactSteps } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a free Meta ads audit from Faisal Rehman, or book a strategy call. The report arrives within 48 hours.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 pt-28 pb-24">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Free Meta ads audit</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Let’s find what’s holding your ads back.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-soft">
            Tell me about your business and I’ll audit your ad account for free. No obligation, no hard sell.
          </p>
          <h2 className="mt-10 font-display text-2xl font-semibold">What happens next</h2>
          <ol className="mt-5 space-y-5">
            {contactSteps.map((step) => (
              <li key={step.number} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-bg">
                  {step.number}
                </span>
                <span>
                  <span className="block font-medium">{step.title}</span>
                  <span className="mt-1 block text-sm text-muted">{step.body}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-10 rounded-[28px] border border-line bg-surface p-6">
            <p className="font-medium">Prefer to talk first?</p>
            <Button href={siteConfig.calendarUrl} className="mt-4">
              Book a Free Strategy Call
            </Button>
            <p className="mt-4 text-sm text-muted">
              Or email{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-accent">
                {siteConfig.email}
              </a>
            </p>
            <ul className="mt-4 flex gap-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <SocialIcon name={link.label} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">{siteConfig.location}</p>
          </div>
        </div>
        <ContactForm />
      </Container>
    </main>
  );
}
