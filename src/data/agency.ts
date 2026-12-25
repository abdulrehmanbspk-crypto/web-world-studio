export type WorkCategory = "All" | "Paid Ads" | "UI/UX" | "Custom Dev" | "Payments";

export interface CaseStudyItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<WorkCategory, "All">;
  market: string;
  slotLabel: string;
  metricValue: string;
  metricLabel: string;
  secondaryMetric: string;
  summary: string;
  scopeTags: string[];
  placeholderNote: string;
}

export interface TestimonialItem {
  id: string;
  stat: string;
  statLabel: string;
  quote: string;
  clientPlaceholder: string;
  roleMarket: string;
}

export interface TeamRoleCard {
  code: string;
  roleTitle: string;
  focus: string;
  responsibilities: string[];
  slotLabel: string;
}

export type InsightCategory =
  | "All"
  | "Strategy"
  | "Paid Ads"
  | "Design"
  | "Engineering"
  | "Payments";

export interface InsightArticle {
  slug: string;
  category: Exclude<InsightCategory, "All">;
  title: string;
  excerpt: string;
  readTime: string;
  publishedLabel: string;
  slotLabel: string;
}

export const SITE_BRAND = {
  name: "Web Word Studio",
  shortName: "WWS",
  domain: "webwordstudio.com",
  tagline: "Engineering Digital Success.",
  marketsSummary: "United Kingdom & United Arab Emirates",
} as const;

export const MARQUEE_PLATFORMS = [
  "Meta Ads",
  "Shopify",
  "Stripe",
  "Amazon",
  "eBay",
  "Next.js",
  "Figma",
  "Google Analytics",
] as const;

export const HERO_STATS = [
  { value: "UK & UAE", label: "Primary Markets" },
  { value: "7 Core", label: "Specialized Services" },
  { value: "$90–$1.2K", label: "Transparent Scopes" },
  { value: "100%", label: "Human Team Execution" },
] as const;

export const SIGNATURE_TRACKS = [
  {
    id: "launch",
    badge: "0 to 1",
    title: "Launch & Optimize",
    subtitle:
      "Fixed-scope engineering, conversion architecture, and global payment readiness to take brands from concept to revenue-ready infrastructure.",
    bullets: [
      "Landing Page Optimization",
      "UI/UX Design",
      "Custom Coding",
      "Payment Gateway Setup",
    ],
    ctaLabel: "Explore Fixed Scopes",
    href: "/services#fixed",
    gradientClass: "card-grad-launch",
  },
  {
    id: "scale",
    badge: "Scale & Grow",
    title: "Performance & Retainers",
    subtitle:
      "Disciplined paid acquisition, creative testing, lifecycle email automation, and full-funnel CRO built to compound return on ad spend.",
    bullets: [
      "Meta Ads Management",
      "Media Buying & CRO",
      "Email Marketing Automation",
      "Analytics & Scaling",
    ],
    ctaLabel: "Start a Retainer",
    href: "/services#retainers",
    gradientClass: "card-grad-scale",
  },
] as const;

export const FRAMEWORK_TICKER_PILLS = [
  "/meta-ads",
  "/landing-pages",
  "/ui-ux-design",
  "/custom-code",
  "/cro-audit",
  "/stripe-setup",
  "/email-flows",
  "/analytics",
] as const;

export const FRAMEWORK_HIGHLIGHTS = [
  {
    value: "2x Faster",
    label: "Launch-to-campaign velocity from kickoff to live traffic",
  },
  {
    value: "1 Team",
    label: "Unified execution across dev, design, ads & global payments",
  },
] as const;

export const WORK_CATEGORIES: WorkCategory[] = [
  "All",
  "Paid Ads",
  "UI/UX",
  "Custom Dev",
  "Payments",
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "CS-01",
    slug: "uk-dtc-meta-ads-architecture",
    title: "Full-Funnel Meta Ads & CRO Rebuild for UK Consumer Brand",
    category: "Paid Ads",
    market: "United Kingdom",
    slotLabel: "Case Study Screenshot Slot — Meta Ads & ROAS Dashboard",
    metricValue: "3.4x",
    metricLabel: "Blended ROAS Target Framework",
    secondaryMetric: "4–6 wk sprint turnaround",
    summary:
      "Structured portfolio slot showcasing Meta Ads Management paired with dedicated landing page CRO to stabilize CPA and scale profitable ad sets.",
    scopeTags: ["Meta Ads", "Landing Page CRO", "CAPI Tracking"],
    placeholderNote: "Ready to swap with verified client creative & Ad Manager snapshot.",
  },
  {
    id: "CS-02",
    slug: "uae-fintech-ui-ux-system",
    title: "Enterprise Product UI/UX System & Conversion Flow",
    category: "UI/UX",
    market: "United Arab Emirates",
    slotLabel: "Case Study Screenshot Slot — Desktop & Mobile Figma UI Frame",
    metricValue: "+38%",
    metricLabel: "Checkout Flow Clarity Benchmark",
    secondaryMetric: "WCAG AA Contrast System",
    summary:
      "Structured portfolio slot demonstrating clean typographic hierarchy, responsive Figma design tokens, and frictionless onboarding flows.",
    scopeTags: ["UI/UX Design", "Design System", "Mobile Flow"],
    placeholderNote: "Ready to swap with live Figma prototype screens or product captures.",
  },
  {
    id: "CS-03",
    slug: "nextjs-custom-storefront-engineering",
    title: "Custom Next.js Web Build & High-Speed Checkout Architecture",
    category: "Custom Dev",
    market: "UK & UAE",
    slotLabel: "Case Study Screenshot Slot — Production Web Application UI",
    metricValue: "98/100",
    metricLabel: "Core Web Vitals Performance Target",
    secondaryMetric: "Sub-second page transitions",
    summary:
      "Structured portfolio slot highlighting bespoke TypeScript/Next.js frontend engineering, technical SEO hygiene, and API integration.",
    scopeTags: ["Custom Coding", "Next.js", "Performance"],
    placeholderNote: "Ready to swap with production URL preview & Lighthouse report.",
  },
  {
    id: "CS-04",
    slug: "cross-border-stripe-marketplace-rails",
    title: "Multi-Currency Stripe & Marketplace Seller Infrastructure",
    category: "Payments",
    market: "International (UK / UAE)",
    slotLabel: "Case Study Screenshot Slot — Payment & Marketplace Architecture",
    metricValue: "4 Rails",
    metricLabel: "Stripe, Amazon, eBay & Storefront",
    secondaryMetric: "Multi-currency readiness",
    summary:
      "Structured portfolio slot detailing end-to-end international payment gateway configuration and seller account readiness for cross-border growth.",
    scopeTags: ["Stripe Integration", "Amazon & eBay", "Global Checkout"],
    placeholderNote: "Ready to swap with anonymized payment architecture diagram.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "T-01",
    stat: "4 wks",
    statLabel: "From brief to live Meta campaigns",
    quote:
      "Having our landing page redesign, custom code fixes, and Meta Ads managed under one roof eliminated weeks of back-and-forth between separate freelancers.",
    clientPlaceholder: "Client Name Placeholder",
    roleMarket: "Founder, E-Commerce Brand — United Kingdom",
  },
  {
    id: "T-02",
    stat: "100%",
    statLabel: "Payment rail & checkout uptime",
    quote:
      "Web Word Studio resolved our cross-border Stripe integration and seller account setup quickly, allowing our UAE storefront to accept international cards reliably.",
    clientPlaceholder: "Client Name Placeholder",
    roleMarket: "Operations Director — United Arab Emirates",
  },
  {
    id: "T-03",
    stat: "2x",
    statLabel: "Faster campaign iteration cycle",
    quote:
      "Clear pricing, structured sprint milestones, and direct communication with the people actually building the pages and running the ad account.",
    clientPlaceholder: "Client Name Placeholder",
    roleMarket: "Growth Lead — International SaaS",
  },
];

export const ABOUT_CAPABILITIES = [
  {
    title: "Web Development",
    desc: "Production Next.js web apps, custom Shopify modules, and speed-tuned landing pages built with clean TypeScript.",
  },
  {
    title: "Media Buying",
    desc: "Disciplined Meta Ads management, multi-channel performance testing, and conversion rate optimization.",
  },
  {
    title: "Email Marketing",
    desc: "Automated lifecycle flows, deliverability authentication, and retention campaigns built to grow LTV.",
  },
  {
    title: "Global Payments",
    desc: "Cross-border Stripe setup, Amazon & eBay seller readiness, and multi-currency checkout integrations.",
  },
  {
    title: "Client Success",
    desc: "Direct human collaboration, transparent fixed or retainer scopes, and structured sprint accountability.",
  },
] as const;

export const TEAM_ROLES: TeamRoleCard[] = [
  {
    code: "01",
    roleTitle: "Lead Web Developer & Media Buyer",
    focus: "Full-Stack Architecture & Paid Acquisition",
    responsibilities: [
      "Next.js, React & custom storefront engineering",
      "Meta Ads campaign structure & ROAS optimization",
      "Landing page CRO & tracking instrumentation",
    ],
    slotLabel: "Team Portrait Placeholder — Technical & Growth Lead",
  },
  {
    code: "02",
    roleTitle: "Software & Email Systems Engineer",
    focus: "Custom Systems, Automation & Retention",
    responsibilities: [
      "Custom software modules, APIs & UI implementation",
      "Lifecycle email architecture & ESP deliverability",
      "Cross-border Stripe & marketplace technical setup",
    ],
    slotLabel: "Team Portrait Placeholder — Systems & Email Lead",
  },
  {
    code: "03",
    roleTitle: "Client Communications Lead",
    focus: "UK & UAE Partner Delivery & Onboarding",
    responsibilities: [
      "Proposal scoping, timeline alignment & sprint reviews",
      "Transparent milestone reporting without middlemen",
      "Cross-timezone coordination across UK & UAE clients",
    ],
    slotLabel: "Team Portrait Placeholder — Client Success Lead",
  },
];

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  "All",
  "Strategy",
  "Paid Ads",
  "Design",
  "Engineering",
  "Payments",
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "why-paid-ads-fail-without-landing-page-cro",
    category: "Paid Ads",
    title: "Why Meta Ads Fail Without Landing Page Optimization",
    excerpt:
      "Most wasted ad spend happens after the click. How aligning ad creative hooks with above-the-fold page hierarchy lowers CPA.",
    readTime: "5 min read",
    publishedLabel: "WWS Playbook",
    slotLabel: "Article Cover Slot — Paid Acquisition & CRO",
  },
  {
    slug: "uk-uae-cross-border-stripe-seller-readiness",
    category: "Payments",
    title: "UK & UAE Cross-Border Payment Readiness: Stripe, Amazon & eBay",
    excerpt:
      "A practical breakdown of gateway documentation, multi-currency checkout routing, and avoiding marketplace account holds.",
    readTime: "6 min read",
    publishedLabel: "Infrastructure Guide",
    slotLabel: "Article Cover Slot — Global Payment Rails",
  },
  {
    slug: "four-to-six-week-agency-sprint-framework",
    category: "Strategy",
    title: "Compressing a 12-Week Agency Build into a 4–6 Week Sprint",
    excerpt:
      "Why pairing UI/UX design, custom coding, and acquisition under one execution team removes handoff friction.",
    readTime: "4 min read",
    publishedLabel: "Delivery Model",
    slotLabel: "Article Cover Slot — WWS Sprint System",
  },
  {
    slug: "high-contrast-editorial-ui-for-conversion",
    category: "Design",
    title: "High-Contrast Editorial UI: Designing for Trust in B2B & DTC",
    excerpt:
      "How disciplined typography, alternating dark/light sections, and zero visual clutter elevate perceived brand authority.",
    readTime: "5 min read",
    publishedLabel: "Design Notes",
    slotLabel: "Article Cover Slot — Editorial Interface Design",
  },
  {
    slug: "custom-nextjs-vs-bloated-templates",
    category: "Engineering",
    title: "When Custom Coding Beats Bloated Storefront Templates",
    excerpt:
      "Third-party scripts quietly tax mobile conversion rates. Measuring Core Web Vitals gains from lean custom code.",
    readTime: "5 min read",
    publishedLabel: "Engineering Brief",
    slotLabel: "Article Cover Slot — Frontend Architecture",
  },
];

export const BUDGET_OPTIONS = [
  "$90 – $300 (Optimization / Design / Custom Code)",
  "$400 – $500 / mo (Meta Ads Retainer)",
  "$500 – $1,200 (Payment Gateways & Multi-Scope)",
  "$1,200 – $3,000+ (Full-Stack Build + Growth Retainer)",
  "Custom Scope (Multi-Channel Media Buying / Email)",
] as const;

export const MARKET_OPTIONS = [
  "United Kingdom (UK)",
  "United Arab Emirates (UAE)",
  "UK & UAE (Dual Market)",
  "International / Other",
] as const;
