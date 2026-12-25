export type CurrencyView = "BOTH" | "PKR" | "USD";

export type ServiceCategoryId =
  | "web-apps"
  | "ecommerce"
  | "branding-uiux"
  | "paid-media-growth"
  | "sourcing-marketplaces"
  | "business-ai";

export type PricingModel =
  | "fixed"
  | "monthly"
  | "plus_actual_cost"
  | "commission_min"
  | "plus_gov_fees"
  | "custom_quote";

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategoryId;
  shortDesc: string;
  deliverables: string[];
  pricingModel: PricingModel;
  /** Numeric PKR price used for cart totals (null for custom quote) */
  pkr: number | null;
  /** Numeric USD price used for cart totals (null for custom quote or PKR-only) */
  usd: number | null;
  /** Exact display label required by spec */
  priceLabel: "Launch price" | "Custom quote";
  /** Display suffix e.g. "+ government fees", "5% of order, min", etc. */
  pricePrefix?: string;
  priceSuffix?: string;
  turnaround: string;
  badge?: string;
  /** Assets the client should prepare for work guidance */
  clientPrep: string[];
  /** Suggested companion service IDs */
  recommendedIds: string[];
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface CartItem {
  serviceId: string;
  quantity: number;
}

export interface ServiceBundle {
  id: string;
  name: string;
  tag: string;
  description: string;
  serviceIds: string[];
}

export interface MediaAsset {
  image: string;
  alt: string;
  video?: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  market: string;
  year: string;
  categories: string[];
  metric: string;
  metricLabel: string;
  secondaryMetrics: { value: string; label: string }[];
  layout: "wide" | "tall";
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  stack: string[];
  relatedServiceIds: string[];
  media: MediaAsset;
}

export interface CapabilityPillar {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  targetCategory: ServiceCategoryId;
  media: MediaAsset;
}

export interface InsightArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: {
    name: string;
    role: string;
  };
  media: MediaAsset;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  market: string;
  result: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Pricing" | "Process" | "Launch & Support";
}

export interface ProcessStep {
  index: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
}

export interface GlobalHub {
  city: string;
  region: string;
  timezone: string;
  focus: string;
  addressLine: string;
}
