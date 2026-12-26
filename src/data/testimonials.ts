export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  market: string;
}

export interface TrustStandard {
  index: string;
  title: string;
  description: string;
}

/**
 * Intentionally empty until verified client reviews are added.
 * Any items added here will render automatically in TrustStandardsSection.
 */
export const TESTIMONIALS: Testimonial[] = [];

export const AGENCY_TRUST_STANDARDS: TrustStandard[] = [
  {
    index: "01",
    title: "100% Client Ownership",
    description:
      "Clients retain full ownership of domains, source code repositories, Figma files, Shopify stores, and ad accounts from day one.",
  },
  {
    index: "02",
    title: "Structured Milestone Delivery",
    description:
      "Clear timelines, transparent PKR / USD Launch pricing, structured quality assurance, and dedicated project coordination.",
  },
  {
    index: "03",
    title: "Global 24/7 Remote Operations",
    description:
      "Seamless delivery across Pakistan, Middle East (UAE, KSA, Oman), UK, US, Germany, and China time zones.",
  },
  {
    index: "04",
    title: "End-to-End Execution",
    description:
      "Web engineering, branding, e-commerce systems, and performance media buying aligned under one accountable roof.",
  },
];

