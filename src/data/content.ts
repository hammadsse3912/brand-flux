export const stats = [
  { value: "6+", label: "years running Meta ads" },
  { value: "1,500+", label: "ad accounts managed" },
  { value: "$3M+", label: "in ad spend managed" },
  { value: "15.5x", label: "top return on ad spend" },
] as const;

export const recentResults = [
  { client: "UK print store", channel: "Meta Ads", value: "15.48x ROAS", href: "/case-studies#banner-world" },
  { client: "Florida remodeler", channel: "Meta Ads", value: "$10.33 / lead", href: "/case-studies#energreen" },
  { client: "Dental clinic, Canada", channel: "Google Ads", value: "390 patients", href: "/case-studies#google-ads" },
  { client: "Calculator website, Spain", channel: "SEO", value: "6.7x clicks", href: "/case-studies#seo" },
] as const;

export const homeCaseStudies = [
  {
    id: "banner-world",
    image: "/images/case-studies/banner-world/custom-backdrops.webp",
    width: 560,
    height: 1045,
    alt: "Banner World Facebook ad for custom printed backdrops",
    eyebrow: "E-commerce · UK banner printing · Meta Ads",
    stat: "15.48x",
    summary: "£159,688 in revenue from £10,314 in ad spend. 894 orders over 12+ months.",
    watch: false,
  },
  {
    id: "scrubs-plus",
    image: "/images/case-studies/scrubs-plus/jungle-bloom.webp",
    width: 310,
    height: 540,
    alt: "Scrubs Plus ad featuring a customer review",
    eyebrow: "E-commerce · Australian medical apparel · Meta Ads",
    stat: "4.96x → 6.50x",
    summary:
      "$296,817 in revenue in 10.5 months. Monthly revenue grew from $5.9K to $28K on 3.6x the spend.",
    watch: false,
  },
  {
    id: "7-diamond-builders",
    image: "/images/case-studies/7-diamond-builders/lanai-screen-room.webp",
    width: 356,
    height: 608,
    alt: "7 Diamond Builders lanai screen room lead ad",
    eyebrow: "Home services · Florida renovation · Meta Ads",
    stat: "2,293",
    summary:
      "Quote requests in 9.5 months. As low as $11.56 per lead in the best month. The Lanai Screen Room ad alone brought 730 leads.",
    watch: true,
  },
  {
    id: "energreen",
    image: "/images/case-studies/energreen/kitchen.webp",
    width: 334,
    height: 603,
    alt: "EnerGreen kitchen remodel lead ad priced at $6,999",
    eyebrow: "Home services · Florida remodeling · Meta Ads",
    stat: "2,987",
    summary: "Leads at $10.33 each. From a brand-new ad account with no history to nearly 3,000 kitchen, bathroom and fence leads in 9 months.",
    watch: false,
  },
] as const;

export const googleResults = [
  {
    id: "dental-edmonton",
    eyebrow: "Google Ads · Dental clinic · Edmonton, Canada",
    title: "390 patient enquiries",
    body: "From 7,010 clicks and $52K in spend, in one of Canada's most competitive dental markets.",
    detail:
      "Search campaigns focused on high-intent dental searches, with irrelevant search terms cut out. 7,010 clicks and $52K in spend at $133 per enquiry in a competitive city market.",
    images: [
      {
        src: "/images/google-seo/dental-edmonton.webp",
        width: 1494,
        height: 328,
        alt: "Google Ads results for a dental clinic in Edmonton showing 390 conversions",
      },
    ],
  },
  {
    id: "fencing-utah",
    eyebrow: "Google Ads · Fencing company · Utah, USA",
    title: "13.9% of clicks became leads",
    body: "47 leads from 338 clicks at $44.89 each, by targeting only high-intent fencing searches.",
    detail:
      "Service-based keywords aimed only at people ready to buy. 13.9% of clicks became leads, at $44.89 each.",
    images: [
      {
        src: "/images/google-seo/fencing-utah.webp",
        width: 732,
        height: 430,
        alt: "Google Ads results for a Utah fencing company showing 47 leads from 338 clicks",
      },
    ],
  },
  {
    id: "calculator-seo",
    eyebrow: "SEO · Online calculator site · Spain",
    title: "6.7x search clicks in 28 days",
    body: "From page two to page one: clicks up from 32 to 215, impressions from 27.3K to 164K. AI search visibility up 9x.",
    detail:
      "Clicks 32 to 215. Impressions 27.3K to 164K. Average position 14 to 8.8. AI impressions 469 to 4.33K over 28 days.",
    images: [
      {
        src: "/images/google-seo/calculator-clicks.webp",
        width: 1349,
        height: 599,
        alt: "Search Console chart showing calculator-site clicks rising 6.7 times",
      },
      {
        src: "/images/google-seo/calculator-ai.webp",
        width: 1343,
        height: 511,
        alt: "Search Console chart showing AI impressions for the calculator site",
      },
    ],
  },
  {
    id: "dental-local-seo",
    eyebrow: "Local SEO · Dental practice · June – November 2025",
    title: "57% more phone calls",
    body: "Profile views up 63.7% to 4,953 in six months, with a 4.9-star rating from 107 reviews.",
    detail:
      "159 calls, up 57.4%. Profile views up 63.7% to 4,953. 4.9 stars from 107 reviews.",
    images: [
      {
        src: "/images/google-seo/dental-calls.webp",
        width: 1197,
        height: 481,
        alt: "Google Business Profile calls report for a dental practice",
      },
      {
        src: "/images/google-seo/dental-profile-views.webp",
        width: 1200,
        height: 478,
        alt: "Google Business Profile views report for a dental practice",
      },
    ],
  },
] as const;

export const services = [
  {
    id: "meta-ads",
    title: "Meta Ads",
    featured: true,
    summary:
      "Facebook and Instagram ads built from real customer research, so the right people see them and the right people buy.",
    fit: "Best for online stores that want profitable sales, and local service businesses that want steady quote requests and bookings.",
    proof: [
      { value: "15.48x", label: "ROAS, UK print store" },
      { value: "$10.33", label: "per lead, Florida remodeler" },
    ],
    included: [
      "Customer research: the words your buyers actually use",
      "Competitor ad research and the gaps they leave open",
      "Angles, hooks and ad copy written from that research",
      "Creative direction for images, video and UGC-style ads",
      "Campaign build, Pixel and Conversions API tracking",
      "Weekly optimisation, retargeting and plain-English reports",
    ],
  },
  {
    id: "google-ads",
    title: "Google Ads",
    featured: false,
    summary: "Search and YouTube campaigns that catch buyers at the moment they're looking for you.",
    points: [
      "Keyword research around high-intent searches",
      "Search, Performance Max and YouTube campaigns",
      "Search-term cleanup to stop wasted clicks",
      "Conversion tracking and bidding",
    ],
    example: "390 patient enquiries for a dental clinic in Edmonton, Canada.",
  },
  {
    id: "social-media",
    title: "Social Media Marketing",
    featured: false,
    summary: "Content and page management that keeps your brand visible between the ads.",
    points: [
      "Monthly content plan for Facebook and Instagram",
      "Posts, Reels and Stories that match your ads",
      "Page setup and profile optimisation",
      "Comment and message management",
    ],
    example: "Over a year managing social media for a Florida builder.",
  },
  {
    id: "seo",
    title: "SEO",
    featured: false,
    summary:
      "Rank for the searches your customers already make, and get traffic you don't pay for per click. Includes Google's AI results.",
    points: [
      "Technical fixes: indexing, structure and speed",
      "On-page and content optimisation",
      "Local SEO and Google Business Profile",
      "Optimised for Google's AI results",
    ],
    example: "Search clicks up 6.7x in 28 days for a Spanish calculator site.",
  },
] as const;

export const addOns = [
  {
    title: "Ad creative & UGC",
    body: "Static, video and UGC-style ads designed around your best angles.",
  },
  {
    title: "Landing pages & funnels",
    body: "Pages built to turn ad clicks into leads and sales.",
  },
  {
    title: "Tracking setup",
    body: "Meta Pixel, Conversions API, GA4 and events, so the numbers you see are real.",
  },
  {
    title: "CRM & automation",
    body: "Lead follow-up so enquiries don't sit in an inbox.",
  },
  {
    title: "Email & SMS for e-commerce",
    body: "Flows that bring online-store customers back.",
  },
] as const;

export const processSteps = [
  { number: "01", title: "Audit", body: "We review your current ads, tracking and offer." },
  { number: "02", title: "Research", body: "Customer language, competitor ads and the gaps they leave." },
  { number: "03", title: "Strategy", body: "Angles, audiences and a budget plan." },
  { number: "04", title: "Creative & copy", body: "Ads built from the research, not from guesswork." },
  { number: "05", title: "Launch", body: "Clean campaign setup and tracking you can trust." },
  { number: "06", title: "Optimise & report", body: "Weekly changes and plain-English reports." },
] as const;

export const auditChecks = [
  "Tracking health: Pixel, Conversions API and events checked",
  "Campaign structure: how your budget is split and where it leaks",
  "Creative review: which ads to keep, fix or switch off",
  "Audience check: who you're reaching versus who buys",
  "Funnel review: landing page or lead form, step by step",
  "Your top 5 fixes, in priority order",
] as const;

export const faqs = [
  {
    question: "Who actually runs my ads?",
    answer:
      "I lead the strategy on every account myself. My team handles the build, creative and day-to-day management, so you get senior thinking without agency layers.",
  },
  {
    question: "Do you work with businesses outside the US?",
    answer:
      "Yes. I work remotely with clients in the US, UK, Canada, Australia and the UAE.",
  },
  {
    question: "What ad budget do I need?",
    answer:
      "It depends on your offer and what a lead or sale is worth. On the free audit I'll tell you whether a budget can be tested properly. If the numbers don't work, I'll say so before you spend.",
  },
  {
    question: "How soon will I see results?",
    answer:
      "Campaigns can start delivering in the first weeks. The useful read comes once there is enough data to judge cost per lead or return on ad spend. I'll set that expectation before anything launches.",
  },
  {
    question: "Is the audit free?",
    answer:
      "Yes. No obligation and no hard sell. You get a plain-English report within 48 hours.",
  },
  {
    question: "When do I see a price?",
    answer:
      "After the audit. Every account is different, and you get a clear plan and price before anything starts. There are no prices on this site.",
  },
  {
    question: "What do you manage?",
    answer:
      "Meta Ads is the core service. Google Ads, social media and SEO sit alongside it, plus add-ons such as creative, landing pages, tracking, CRM and email.",
  },
  {
    question: "How do we start?",
    answer:
      "Send the form on the contact page, or book a free strategy call if you'd rather talk first.",
  },
] as const;

export const videos = [
  {
    id: "ida",
    src: "/videos/ida-guntelberg.mp4",
    poster: "/images/testimonials/ida.webp",
    quote: "Helped me get a lot of new clients. He definitely over-delivers.",
    name: "Ida Louisa Güntelberg",
    role: "Owner, Nueli (medical spa) & Placementlink (travel) · Denmark",
  },
  {
    id: "frontline",
    src: "/videos/frontline-fitness.mp4",
    poster: "/images/testimonials/frontline.webp",
    quote: "I couldn't recommend him enough. He is the best guy for the job.",
    name: "Owner, Frontline Fitness Coaching",
    role: "Online fitness coaching · British Columbia, Canada",
  },
  {
    id: "mike",
    src: "/videos/mike-arodak.mp4",
    poster: "/images/testimonials/mike.webp",
    quote: "Over one year… very quick in response, and I'm getting good results.",
    name: "Mike Arodak",
    role: "7 Diamond Builders & 7 Days New Roof · Florida, USA",
  },
] as const;

export const reviews = [
  { src: "/images/reviews/01.webp", width: 692, height: 292, alt: "Client review from Hilary Kemajou in Canada", translation: "" },
  { src: "/images/reviews/02.webp", width: 709, height: 198, alt: "Client review from Andrea Mercado in the USA", translation: "" },
  { src: "/images/reviews/03.webp", width: 685, height: 173, alt: "Client review from The Meating Room in Canada", translation: "" },
  { src: "/images/reviews/04.webp", width: 703, height: 182, alt: "Client review from Lydia Boughosn in Australia", translation: "" },
  { src: "/images/reviews/05.webp", width: 897, height: 173, alt: "Client review from Ida Louisa", translation: "" },
  { src: "/images/reviews/06.webp", width: 703, height: 249, alt: "Client review from Allison Moon in the USA", translation: "" },
  { src: "/images/reviews/07.webp", width: 688, height: 182, alt: "Client review from Ty Mitch in the UK", translation: "" },
  { src: "/images/reviews/08.webp", width: 686, height: 185, alt: "Client review from John Yogurt Blast in the USA", translation: "" },
  {
    src: "/images/reviews/09.webp",
    width: 706,
    height: 296,
    alt: "Client review from Emilja in Germany, written in German",
    translation:
      "Within a very short time we received over 500 qualified leads. Communication is excellent… You can tell immediately that he knows what he's doing and delivers real results.",
  },
] as const;

export const caseStudies = [
  {
    id: "banner-world",
    eyebrow: "E-commerce · UK banner printing · Meta Ads · 12+ months",
    title: "Banner printing company: £160K revenue at 15.48x ROAS",
    stats: [
      { value: "15.48x", label: "return on ad spend" },
      { value: "£159,688", label: "revenue from £10,314 spend" },
      { value: "894", label: "orders at £11.54 each" },
      { value: "£178.62", label: "average order value" },
    ],
    challenge:
      "The company sells very different products to very different buyers: event backdrops, fence covers, trade banners and door wraps. A general “we print banners” ad meant nothing to any of them.",
    strategy: [
      "Sell the use case, not the printing: one ad per product and buyer.",
      "Give buyers a reason to order now with promo codes.",
      "Keep moving budget toward what converts best.",
    ],
    did: [
      "Built category ads for backdrops, fence covers, trade banners and door wraps.",
      "Ran discount-led product ads with promo codes.",
      "Optimised for purchases continuously for 12+ months.",
    ],
    ads: [
      {
        src: "/images/case-studies/banner-world/trade-price-banners.webp",
        width: 560,
        height: 1045,
        alt: "Banner World ad for trade-price banners",
      },
      {
        src: "/images/case-studies/banner-world/band-stage-backdrops.webp",
        width: 560,
        height: 1045,
        alt: "Banner World ad for band and stage backdrops",
      },
    ],
    results: {
      src: "/images/case-studies/banner-world/results.webp",
      width: 2000,
      height: 541,
      alt: "Ads Manager results for Banner World at 15.48x return on ad spend",
      caption: "Ads Manager. Campaign names are blurred.",
    },
  },
  {
    id: "scrubs-plus",
    eyebrow: "E-commerce · Australian medical apparel · Meta Ads · 7 Jan – 25 Nov 2026",
    title: "Medical apparel brand: ROAS up from 4.96x to 6.50x while spend grew 3.6x",
    stats: [
      { value: "4.96x → 6.50x", label: "return on ad spend" },
      { value: "$22.52 → $18.90", label: "cost per purchase" },
      { value: "1,398 → 2,414", label: "purchases" },
      { value: "$156K → $297K", label: "revenue" },
    ],
    challenge:
      "Results were healthy but stuck at about $5.9K in sales a month. The goal was to grow without giving up profitability.",
    strategy: [
      "One main sales campaign as the growth engine, with new collections in their own campaign.",
      "Retargeting split out, so warm shoppers see the offer that brings them back.",
      "Budget raised only as fast as ROAS could hold.",
    ],
    did: [
      "Created product-category ads, discount-led statics and seasonal promo creatives.",
      "Scaled the main campaign to $31K in spend at 7.72x ROAS.",
      "Ran retargeting that returned 16.05x ROAS.",
    ],
    ads: [
      {
        src: "/images/case-studies/scrubs-plus/christmas-scrubs.webp",
        width: 329,
        height: 563,
        alt: "Scrubs Plus Christmas scrubs ad",
      },
      {
        src: "/images/case-studies/scrubs-plus/jungle-bloom.webp",
        width: 310,
        height: 540,
        alt: "Scrubs Plus Jungle Bloom review ad",
      },
    ],
    results: {
      src: "/images/case-studies/scrubs-plus/results.webp",
      width: 1822,
      height: 723,
      alt: "Ads Manager results for Scrubs Plus at 6.50x return on ad spend",
      caption: "Ads Manager, 7 Jan – 25 Nov 2026. Campaign names hidden. Monthly revenue grew from about $5.9K to about $28K.",
    },
  },
  {
    id: "7-diamond-builders",
    eyebrow: "Home services · Florida renovation · Meta Ads · 16 Nov 2023 – 31 Aug 2024",
    title: "Home renovation contractor: 2,293 leads in 9.5 months, as low as $11.56 each",
    stats: [
      { value: "2,293", label: "quote requests" },
      { value: "$11.56", label: "per lead, best month" },
      { value: "$27.19", label: "per lead, average" },
      { value: "475K", label: "homeowners reached" },
    ],
    challenge:
      "7 Diamond Builders sells many big-ticket outdoor projects at once: lanai screen rooms, sunrooms, solar carports, fencing and roofing. One generic ad couldn't speak to all those homeowners.",
    strategy: [
      "Every service gets its own ads, so each homeowner sees the project they're planning.",
      "A short path to a quote with Facebook lead forms.",
      "Real project photos, starting prices and Florida-specific messaging.",
    ],
    did: [
      "Found the winner: the Lanai Screen Room ad alone brought 730 leads.",
      "Grew monthly spend from about $1.4K to about $10K as results held.",
      "Managed $62.1K in ad spend across 15 campaigns.",
    ],
    ads: [
      {
        src: "/images/case-studies/7-diamond-builders/lanai-screen-room.webp",
        width: 356,
        height: 608,
        alt: "Lanai screen room lead ad for 7 Diamond Builders",
      },
      {
        src: "/images/case-studies/7-diamond-builders/screen-room-summer.webp",
        width: 369,
        height: 615,
        alt: "Summer screen room lead ad for 7 Diamond Builders",
      },
    ],
    results: {
      src: "/images/case-studies/7-diamond-builders/results.webp",
      width: 1800,
      height: 843,
      alt: "Ads Manager results for 7 Diamond Builders showing 2,293 leads",
      caption: "Ads Manager, 16 Nov 2023 – 31 Aug 2024.",
    },
    videoId: "mike" as const,
  },
  {
    id: "energreen",
    eyebrow: "Home services · Florida remodeling · Meta Ads · 1 Mar – 25 Nov 2026",
    title: "Remodeling company: 2,987 leads at $10.33 from a brand-new account",
    stats: [
      { value: "2,987", label: "leads" },
      { value: "$10.33", label: "per lead" },
      { value: "$30.8K", label: "ad spend" },
      { value: "$5.18", label: "per lead, fence offer" },
    ],
    challenge:
      "The company started with no ad history: a fresh account, no data and no proven offers. Remodels are big decisions, so homeowners hesitate to ask for a quote.",
    strategy: [
      "Lead with a starting price, so homeowners know what to expect.",
      "Show the work, before-and-after and in-progress videos.",
      "A campaign per service, so budget follows the cheapest leads.",
    ],
    did: [
      "Launched lead form campaigns for kitchens, bathrooms and vinyl fences.",
      "The kitchen campaign alone brought 1,347 leads at $8.82.",
      "Added a fence offer that produced 221 leads at $5.18.",
    ],
    ads: [
      {
        src: "/images/case-studies/energreen/kitchen.webp",
        width: 334,
        height: 603,
        alt: "EnerGreen kitchen remodel ad at $6,999",
      },
      {
        src: "/images/case-studies/energreen/bathroom.webp",
        width: 340,
        height: 594,
        alt: "EnerGreen bathroom remodel ad at $4,999",
      },
    ],
    results: {
      src: "/images/case-studies/energreen/results.webp",
      width: 1807,
      height: 652,
      alt: "Ads Manager results for EnerGreen showing 2,987 leads",
      caption: "Ads Manager, 1 Mar – 25 Nov 2026. Campaign names hidden.",
    },
  },
] as const;

export const moreResults = [
  { value: "7.69x ROAS", label: "Meta Ads · Fashion boutique, USA" },
  { value: "3,853 leads", label: "Meta Ads · Cash for cars, Canada" },
  { value: "€2.67 per lead", label: "Meta Ads · Insurance advisory, Germany. 1,241 leads in 1 month, with ads in Arabic, Turkish and Romanian." },
  { value: "1,100 demo leads", label: "Meta Ads · B2B SaaS CRM, USA. At $16.13 each, from $17.7K spend." },
] as const;

export const rules = [
  {
    number: "01",
    title: "Research before ads",
    body: "Your customers already tell you what makes them buy, in reviews, comments and questions. The ads are built from their words.",
  },
  {
    number: "02",
    title: "Honest numbers",
    body: "You see what Ads Manager sees: real leads, real sales, real cost. Reports in plain English, no jargon.",
  },
  {
    number: "03",
    title: "Scale what's proven",
    body: "Budget only goes up behind ads that already work. No big bets on guesses with your money.",
  },
] as const;

export const industries = [
  "E-commerce",
  "Home services & remodeling",
  "Med spas & clinics",
  "Legal",
  "Automotive",
  "Real estate",
  "Fitness & coaching",
  "Insurance",
  "SaaS",
] as const;

export const tools = [
  "Meta Ads Manager",
  "Meta Pixel & Conversions API",
  "Google Ads",
  "GA4",
  "Google Tag Manager",
  "Looker Studio",
  "Shopify",
  "GoHighLevel",
  "Canva",
  "CapCut",
] as const;

export const contactSteps = [
  { number: "1", title: "You send your details.", body: "Takes 2 minutes." },
  { number: "2", title: "I audit your account.", body: "Tracking, structure, creative, audience and funnel." },
  {
    number: "3",
    title: "You get your top 5 fixes.",
    body: "A plain-English report within 48 hours, plus a call to walk through it if you want one.",
  },
] as const;

export const businessTypes = ["Online store", "Local service business", "Something else"] as const;

export const spendRanges = [
  "Not running ads yet",
  "Under $1,000",
  "$1,000–$5,000",
  "$5,000–$20,000",
  "$20,000+",
] as const;
