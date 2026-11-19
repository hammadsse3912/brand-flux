import type { NavItem, SocialLink } from "@/types";

// Every value marked PLACEHOLDER must be replaced with real details before launch.
export const siteConfig = {
  name: "BrandFlux",
  ownerName: "[Your Name]", // PLACEHOLDER
  title: "BrandFlux — Meta Ads, Google Ads & Social Media Marketing",
  description:
    "Freelance digital marketer helping brands grow with Meta Ads, Google Ads and social media marketing.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.brandflux.io",
  email: "hello@brandflux.io", // PLACEHOLDER
  location: "[City, Country]", // PLACEHOLDER
  yearsExperience: "3–5",
  fiverrUrl: "https://www.fiverr.com/[your-username]", // PLACEHOLDER
  // Shows "Sample content" labels on mock projects, reviews and stats.
  // Turn off only once every mock entry in src/data has been replaced with real information.
  showSampleLabels: true,
} as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "Fiverr", href: siteConfig.fiverrUrl },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/[your-profile]" }, // PLACEHOLDER
  { label: "Instagram", href: "https://www.instagram.com/[your-handle]" }, // PLACEHOLDER
  { label: "Facebook", href: "https://www.facebook.com/[your-page]" }, // PLACEHOLDER
];
