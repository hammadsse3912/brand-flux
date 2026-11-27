import type { NavItem, SocialLink } from "@/types";

export const siteConfig = {
  name: "BrandFlux",
  ownerName: "Faisal Rehman",
  title: "BrandFlux — Meta Ads, Google Ads and SEO",
  description:
    "Faisal Rehman runs Meta Ads, Google Ads and SEO for online stores and local service businesses. Results are measured by leads and sales.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.brandflux.io",
  email: "faisal@brandflux.io",
  location: "Remote · Working with clients in the US, UK, Canada, Australia and UAE",
  calendarUrl: "https://calendar.app.google/iBAtcZxX4ks6iujQ6",
  showSampleLabels: false,
} as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/faisalryhman/" },
  { label: "Instagram", href: "https://www.instagram.com/faysalryhman/" },
  { label: "Facebook", href: "https://www.facebook.com/faysalryhman" },
  { label: "X", href: "https://x.com/FaisalRyhman" },
];
