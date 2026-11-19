import type { Project, ServiceSlug } from "@/types";

// SAMPLE CONTENT — replace every entry with real, client-approved case studies.
// Do not publish invented clients, budgets or results.
export const projects: Project[] = [
  {
    slug: "sample-meta-ads-ecommerce",
    title: "Sample Case Study: E-commerce Meta Ads",
    client: "[Client Name]",
    industry: "[Industry — e.g. E-commerce]",
    category: "meta-ads",
    year: "[Year]",
    summary: "Placeholder summary describing the client goal and the Meta Ads approach used.",
    cover: "/images/placeholders/project-meta.svg",
    featured: true,
    isPlaceholder: true,
    challenge: "[Describe the client's starting point and the main problem to solve.]",
    strategy: ["[Strategy point one]", "[Strategy point two]", "[Strategy point three]"],
    execution: ["[Execution step one]", "[Execution step two]", "[Execution step three]"],
    metrics: [
      { label: "[Metric — e.g. ROAS]", value: "[Value]" },
      { label: "[Metric — e.g. Cost per purchase]", value: "[Value]" },
      { label: "[Metric — e.g. Purchases]", value: "[Value]" },
    ],
    gallery: [],
  },
  {
    slug: "sample-google-search-leads",
    title: "Sample Case Study: Google Search Lead Generation",
    client: "[Client Name]",
    industry: "[Industry — e.g. Local Services]",
    category: "google-ads",
    year: "[Year]",
    summary: "Placeholder summary describing the client goal and the Google Ads approach used.",
    cover: "/images/placeholders/project-google.svg",
    featured: true,
    isPlaceholder: true,
    challenge: "[Describe the client's starting point and the main problem to solve.]",
    strategy: ["[Strategy point one]", "[Strategy point two]", "[Strategy point three]"],
    execution: ["[Execution step one]", "[Execution step two]", "[Execution step three]"],
    metrics: [
      { label: "[Metric — e.g. Conversion rate]", value: "[Value]" },
      { label: "[Metric — e.g. Cost per lead]", value: "[Value]" },
      { label: "[Metric — e.g. Leads]", value: "[Value]" },
    ],
    gallery: [],
  },
  {
    slug: "sample-social-media-growth",
    title: "Sample Case Study: Social Media Growth",
    client: "[Client Name]",
    industry: "[Industry — e.g. Hospitality]",
    category: "social-media",
    year: "[Year]",
    summary: "Placeholder summary describing the content strategy and growth approach used.",
    cover: "/images/placeholders/project-social.svg",
    featured: true,
    isPlaceholder: true,
    challenge: "[Describe the client's starting point and the main problem to solve.]",
    strategy: ["[Strategy point one]", "[Strategy point two]", "[Strategy point three]"],
    execution: ["[Execution step one]", "[Execution step two]", "[Execution step three]"],
    metrics: [
      { label: "[Metric — e.g. Follower growth]", value: "[Value]" },
      { label: "[Metric — e.g. Engagement rate]", value: "[Value]" },
      { label: "[Metric — e.g. Reach]", value: "[Value]" },
    ],
    gallery: [],
  },
  {
    slug: "sample-youtube-awareness",
    title: "Sample Case Study: YouTube Awareness Campaign",
    client: "[Client Name]",
    industry: "[Industry]",
    category: "google-ads",
    year: "[Year]",
    summary: "Placeholder summary for a YouTube or Display campaign.",
    cover: "/images/placeholders/project-google.svg",
    featured: false,
    isPlaceholder: true,
    challenge: "[Describe the client's starting point and the main problem to solve.]",
    strategy: ["[Strategy point one]", "[Strategy point two]"],
    execution: ["[Execution step one]", "[Execution step two]"],
    metrics: [
      { label: "[Metric — e.g. Views]", value: "[Value]" },
      { label: "[Metric — e.g. Cost per view]", value: "[Value]" },
    ],
    gallery: [],
  },
];

export const projectCategories: { label: string; value: ServiceSlug | "all" }[] = [
  { label: "All Work", value: "all" },
  { label: "Meta Ads", value: "meta-ads" },
  { label: "Google Ads", value: "google-ads" },
  { label: "Social Media", value: "social-media" },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}
