import { Megaphone, Search, Users } from "lucide-react";
import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "meta-ads",
    number: "01",
    title: "Meta Ads",
    shortTitle: "Meta Ads",
    summary: "Facebook and Instagram campaigns built to turn attention into customers.",
    description:
      "Full-funnel Meta advertising: audience research, creative direction, campaign structure, pixel and Conversions API setup, and ongoing optimisation based on real performance data.",
    icon: Megaphone,
    deliverables: [
      "Audience and competitor research",
      "Campaign structure and setup",
      "Pixel and Conversions API tracking",
      "Ad creative direction and copywriting",
      "A/B testing and optimisation",
      "Clear performance reporting",
    ],
    platforms: ["Facebook", "Instagram", "Messenger", "Audience Network"],
  },
  {
    slug: "google-ads",
    number: "02",
    title: "Google Ads",
    shortTitle: "Google Ads",
    summary: "Search, Display and YouTube campaigns that reach buyers at the moment of intent.",
    description:
      "Google Ads management across Search, Display, Performance Max and YouTube — from keyword research and conversion tracking to bidding strategy and landing page recommendations.",
    icon: Search,
    deliverables: [
      "Keyword and intent research",
      "Search, Display and YouTube campaigns",
      "Conversion tracking with GA4 and Tag Manager",
      "Ad copy and extensions",
      "Bid strategy and budget pacing",
      "Search term and negative keyword management",
    ],
    platforms: ["Google Search", "Display Network", "YouTube", "Performance Max"],
  },
  {
    slug: "social-media",
    number: "03",
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    summary: "Content strategy, management and growth for a brand people remember.",
    description:
      "Organic social strategy and management: content pillars, monthly calendars, post design direction, captions, community engagement and growth reporting.",
    icon: Users,
    deliverables: [
      "Brand voice and content pillars",
      "Monthly content calendars",
      "Post and reel concepts",
      "Captions and hashtag strategy",
      "Community management",
      "Monthly growth reports",
    ],
    platforms: ["Instagram", "Facebook", "LinkedIn", "TikTok"],
  },
];

export function getService(slug: Service["slug"]) {
  return services.find((service) => service.slug === slug);
}
