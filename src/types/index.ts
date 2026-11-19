import type { LucideIcon } from "lucide-react";

export type ServiceSlug = "meta-ads" | "google-ads" | "social-media";

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Service = {
  slug: ServiceSlug;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
  platforms: string[];
};

export type ProjectMetric = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: ServiceSlug;
  year: string;
  summary: string;
  cover: string;
  featured: boolean;
  isPlaceholder: boolean;
  challenge: string;
  strategy: string[];
  execution: string[];
  metrics: ProjectMetric[];
  gallery: string[];
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  country: string;
  rating: number;
  quote: string;
  service: ServiceSlug;
  source: "fiverr" | "direct";
  isPlaceholder: boolean;
};

export type Stat = {
  value: string;
  label: string;
  isPlaceholder: boolean;
};
