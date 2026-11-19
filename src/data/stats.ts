import type { Stat } from "@/types";

// MOCK DATA — only "Years of experience" is confirmed. Replace the rest with verified
// numbers (e.g. from your Fiverr dashboard) before launch.
export const stats: Stat[] = [
  { value: "3–5", label: "Years of hands-on experience", isPlaceholder: false },
  { value: "150+", label: "Projects delivered on Fiverr", isPlaceholder: true },
  { value: "4.9", label: "Average Fiverr rating", isPlaceholder: true },
  { value: "20+", label: "Countries served", isPlaceholder: true },
];

export const fiverrProfile = {
  // MOCK DATA — replace with your real Fiverr profile details.
  level: "Level 2 Seller",
  rating: "4.9",
  reviews: "120+",
  responseTime: "Within 1 hour",
  memberSince: "2021",
  isPlaceholder: true,
};

export const tools = [
  "Meta Ads Manager",
  "Meta Business Suite",
  "Google Ads",
  "Google Analytics 4",
  "Google Tag Manager",
  "Looker Studio",
  "Canva",
  "CapCut",
];
