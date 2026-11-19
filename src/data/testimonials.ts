import type { Testimonial } from "@/types";

// MOCK DATA — fictional reviews for layout only. Replace with real Fiverr reviews copied
// word-for-word (with the buyer's display name as shown on Fiverr). Never publish these.
export const testimonials: Testimonial[] = [
  {
    id: "mock-1",
    name: "Daniel R.",
    role: "Founder, online apparel store",
    country: "United States",
    rating: 5,
    quote:
      "Rebuilt our Meta account structure from scratch and explained every decision. Within a few weeks our cost per purchase was the lowest it had been all year. Communication was excellent throughout.",
    service: "meta-ads",
    source: "fiverr",
    isPlaceholder: true,
  },
  {
    id: "mock-2",
    name: "Sophie L.",
    role: "Practice manager, dental clinic",
    country: "United Kingdom",
    rating: 5,
    quote:
      "Set up our Google Search campaigns and conversion tracking properly for the first time. We finally know which keywords bring in bookings. Clear reports every week.",
    service: "google-ads",
    source: "fiverr",
    isPlaceholder: true,
  },
  {
    id: "mock-3",
    name: "Omar K.",
    role: "Owner, specialty café",
    country: "United Arab Emirates",
    rating: 5,
    quote:
      "Our Instagram finally has a consistent look and voice. The monthly content calendar saves me hours and engagement has grown steadily since we started.",
    service: "social-media",
    source: "fiverr",
    isPlaceholder: true,
  },
  {
    id: "mock-4",
    name: "Hannah M.",
    role: "Marketing lead, skincare brand",
    country: "Australia",
    rating: 5,
    quote:
      "Very strong on creative testing. We tried angles we would never have thought of and found two winners that are still running. Would hire again without hesitation.",
    service: "meta-ads",
    source: "fiverr",
    isPlaceholder: true,
  },
  {
    id: "mock-5",
    name: "Lucas B.",
    role: "Co-founder, SaaS startup",
    country: "Germany",
    rating: 5,
    quote:
      "Took over a messy Google Ads account and cleaned up wasted spend in the first week. Practical, honest advice and no fluff.",
    service: "google-ads",
    source: "fiverr",
    isPlaceholder: true,
  },
  {
    id: "mock-6",
    name: "Aisha N.",
    role: "Owner, boutique fitness studio",
    country: "Canada",
    rating: 5,
    quote:
      "Handled our Facebook and Instagram pages end to end. Professional, reliable and always on time. Our class bookings from social have noticeably increased.",
    service: "social-media",
    source: "fiverr",
    isPlaceholder: true,
  },
];
