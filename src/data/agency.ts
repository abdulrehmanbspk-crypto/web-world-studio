export type ServiceIconKey =
  | "trending"
  | "code"
  | "cpu"
  | "shopping"
  | "package"
  | "bot"
  | "palette"
  | "video"
  | "penTool"
  | "creditCard"
  | "building"
  | "shield";

export interface ServiceDivision {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  icon: ServiceIconKey;
  featuredOnHome?: boolean;
  image?: string;
  subServices: string[];
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudyItem {
  id: "CS-01" | "CS-02" | "CS-03" | "CS-04";
  slug: string;
  title: string;
  division: string;
  region: string;
  liveUrl?: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: [CaseStudyMetric, CaseStudyMetric, CaseStudyMetric, CaseStudyMetric];
  stack: string[];
}

export interface PricingRow {
  id: string;
  packageName: string;
  division: string;
  marketRate: string;
  studioRate: string;
  savingsBadge: string;
  turnaround: string;
  scopeSummary: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface PartnerLead {
  seat: string;
  role: string;
  divisionScope: string;
  hub: string;
  initials: string;
  image: string;
  podTitle: string;
  teamRoles: string[];
  focus: string;
}

export interface RegionalHub {
  country: string;
  code: string;
  timezone: string;
  focus: string;
}

export const OPERATING_COUNTRIES = [
  "US",
  "Canada",
  "Malaysia",
  "Japan",
  "Pakistan",
  "India",
] as const;

export const TRUST_BAR_ITEMS = [
  { label: "12+ Divisions", sublabel: "138+ Tech & Ad Capabilities" },
  { label: "25% Below Market", sublabel: "Software-House Direct Rates" },
  { label: "24/7 Global Coverage", sublabel: "6 Time-Zone Engineering Hubs" },
  { label: "Partner-Led Delivery", sublabel: "Dedicated Senior Leads" },
] as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Discover",
    desc: "Audit ad accounts, tracking signal (CAPI), storefront speed, codebase, and unit margins.",
  },
  {
    num: "02",
    title: "Design",
    desc: "Architect the UI/UX system, software spec, media testing matrix, and supply pipeline.",
  },
  {
    num: "03",
    title: "Deploy",
    desc: "Ship Next.js/Shopify production code, ad creatives, payment rails, and AI workflows.",
  },
  {
    num: "04",
    title: "Optimize",
    desc: "Tune ROAS, Core Web Vitals, checkout conversion rate, and server-side telemetry.",
  },
  {
    num: "05",
    title: "Scale",
    desc: "Compound winning paid channels, expand regional storefronts, and lock factory volume pricing.",
  },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: "digital-marketing",
    number: "01",
    title: "Performance Media Buying & Paid Ads",
    shortTitle: "Media Buying & Ads",
    tagline:
      "Full-funnel paid acquisition across Meta, Google, TikTok, YouTube, LinkedIn, Amazon PPC, and retargeting engineered for measurable ROAS.",
    icon: "trending",
    featuredOnHome: true,
    image: "/images/services/digital-marketing.png",
    subServices: [
      "Performance Media Buying",
      "Facebook Ads & Meta Scaling",
      "Instagram Ads",
      "Meta CAPI & Server-Side Tracking",
      "Google Search & Shopping Ads",
      "Google Performance Max (PMax)",
      "YouTube Video Ads",
      "TikTok Ads & Spark Ads",
      "LinkedIn B2B Ads",
      "Snapchat & Pinterest Ads",
      "Amazon PPC & Sponsored Ads",
      "Programmatic & Retargeting Funnels",
      "SEO & Local SEO",
      "Technical SEO",
      "Social Media Marketing",
      "Email Marketing (Klaviyo)",
      "Lead Generation & Funnel Optimization",
      "Conversion Rate Optimization (CRO)",
    ],
  },
  {
    id: "web-development",
    number: "02",
    title: "Web Development, Shopify & Full-Stack Coding",
    shortTitle: "Web, Shopify & Code",
    tagline:
      "Enterprise software-house coding across Next.js, React, TypeScript, Node.js, Shopify OS 2.0, Headless Hydrogen, WordPress, and WooCommerce.",
    icon: "code",
    featuredOnHome: true,
    image: "/images/services/web-development.png",
    subServices: [
      "Custom Full-Stack Web Coding (Next.js / React)",
      "TypeScript & Node.js Backend Development",
      "Custom HTML5, CSS3 & Tailwind Engineering",
      "Shopify OS 2.0 & Custom Liquid Themes",
      "Headless Shopify Hydrogen Storefronts",
      "Shopify App & Checkout Customization",
      "WordPress Custom Themes & Plugins",
      "WooCommerce Store Engineering",
      "Web Applications & Client Portals",
      "High-Converting Landing Pages",
      "UI/UX Design Systems (Figma)",
      "REST & GraphQL API Integrations",
      "Core Web Vitals & Speed Optimization",
      "Ongoing Website Maintenance & Support",
    ],
  },
  {
    id: "software-app-development",
    number: "03",
    title: "Software, SaaS & Mobile App Engineering",
    shortTitle: "Software & SaaS",
    tagline:
      "Full-cycle software-house builds for multi-tenant SaaS platforms, native Android/iOS apps, custom CRM/ERP systems, and analytics dashboards.",
    icon: "cpu",
    featuredOnHome: true,
    image: "/images/services/software-app-development.png",
    subServices: [
      "Custom Software Development",
      "SaaS Development",
      "Android App Development",
      "iOS App Development",
      "Cross-Platform Mobile App Development",
      "CRM Development",
      "ERP Development",
      "API & Webhook Integration",
      "Executive Dashboard Development",
    ],
  },
  {
    id: "ecommerce-services",
    number: "04",
    title: "E-Commerce & Marketplace Management",
    shortTitle: "E-Commerce & Stores",
    tagline:
      "End-to-end store operations across Shopify, Amazon FBA/Wholesale, eBay, Etsy, Walmart Marketplace, TikTok Shop, and WooCommerce.",
    icon: "shopping",
    featuredOnHome: true,
    image: "/images/services/ecommerce-services.png",
    subServices: [
      "Shopify Store Setup",
      "Amazon FBA & FBM",
      "Amazon Wholesale",
      "Amazon Private Label",
      "Amazon Dropshipping",
      "eBay Store Management",
      "eBay Dropshipping",
      "Etsy Store Management",
      "Walmart Marketplace",
      "TikTok Shop",
      "WooCommerce Stores",
      "Product Listing & Management",
      "E-commerce Automation",
    ],
  },
  {
    id: "china-sourcing-dropshipping",
    number: "05",
    title: "China Sourcing & Global Supply Chain",
    shortTitle: "China Sourcing",
    tagline:
      "Direct 1688 & Alibaba factory contracting, OEM/ODM manufacturing, pre-shipment QC inspection, retail packaging, and DDP freight.",
    icon: "package",
    featuredOnHome: true,
    image: "/images/services/china-sourcing-dropshipping.png",
    subServices: [
      "Alibaba Sourcing",
      "1688 Sourcing",
      "China Product Sourcing",
      "Supplier Finding",
      "Factory Finding",
      "Product Research",
      "Private Label Sourcing",
      "OEM & ODM Manufacturing",
      "Product Inspection",
      "Product Packaging",
      "Freight Forwarding",
      "International Shipping",
      "Dropshipping Fulfillment",
    ],
  },
  {
    id: "ai-automation",
    number: "06",
    title: "AI Agents & Workflow Automation",
    shortTitle: "AI & Automation",
    tagline:
      "Autonomous AI agents, WhatsApp and CRM workflow automation, AI chatbots, and 24/7 intelligent customer support systems.",
    icon: "bot",
    featuredOnHome: true,
    image: "/images/services/ai-automation.png",
    subServices: [
      "AI Automation",
      "AI Agents",
      "AI Chatbot Development",
      "WhatsApp Automation",
      "Business Automation",
      "CRM Automation",
      "Workflow Automation",
      "AI Website Integration",
      "AI Customer Support",
    ],
  },
  {
    id: "branding-graphic-design",
    number: "07",
    title: "Branding, Graphic & Ad Design",
    shortTitle: "Branding & Ad Design",
    tagline:
      "High-CTR static/carousel ad creatives, brand identity systems, retail packaging design, and clean product UI/UX.",
    icon: "palette",
    subServices: [
      "Logo Design",
      "Brand Identity",
      "Brand Strategy",
      "Graphic Design",
      "Packaging Design",
      "Business Card Design",
      "Social Media Design",
      "Static & Carousel Advertisement Design",
      "UI/UX Visual Systems",
      "Presentation & Pitch Deck Design",
    ],
  },
  {
    id: "video-creative-services",
    number: "08",
    title: "Video & Commercial Ad Production",
    shortTitle: "Video & Ad Reels",
    tagline:
      "Scroll-stopping video ads, Reels/Shorts editing, YouTube production, 2D/3D product animation, motion graphics, and AI video.",
    icon: "video",
    subServices: [
      "Video Editing",
      "YouTube Video Editing",
      "Reels & Shorts Ad Editing",
      "Commercial Video Production",
      "Product Advertisement Videos",
      "Motion Graphics",
      "2D Animation",
      "3D Product Animation",
      "AI Video Creation",
      "Explainer Videos",
    ],
  },
  {
    id: "content-creative-marketing",
    number: "09",
    title: "Content, UGC & Ad Copywriting",
    shortTitle: "Content & Ad Copy",
    tagline:
      "UGC ad creative scripts, direct-response ad copywriting, SEO articles, landing page copy, and product descriptions.",
    icon: "penTool",
    subServices: [
      "Content Writing",
      "Direct-Response Copywriting",
      "Blog Writing",
      "SEO Content",
      "Product Descriptions",
      "Website Content",
      "Social Media Content",
      "UGC Advertisement Creatives",
      "Paid Ad Copywriting",
    ],
  },
  {
    id: "business-accounts-payment-solutions",
    number: "10",
    title: "Business Accounts & Payment Solutions",
    shortTitle: "Accounts & Payments",
    tagline:
      "Compliant gateway integration and setup guidance across Stripe, Payoneer, Wise, PayPal, and major seller marketplaces.",
    icon: "creditCard",
    subServices: [
      "Stripe Setup Assistance",
      "Payoneer Setup Assistance",
      "Wise Setup Assistance",
      "PayPal Setup Assistance",
      "Skrill Setup Assistance",
      "2Checkout Integration",
      "Amazon Seller Account Assistance",
      "eBay Seller Account Assistance",
      "Etsy Seller Account Assistance",
      "Shopify Account Setup",
      "TikTok Shop Setup",
      "Google Workspace Setup",
      "Business Email Setup",
      "Payment Gateway Integration",
    ],
  },
  {
    id: "business-company-services",
    number: "11",
    title: "Business & Company Services",
    shortTitle: "Company & VA Ops",
    tagline:
      "Company & LLC formation guidance, business consulting, market research, and full-time virtual assistant & support pods.",
    icon: "building",
    subServices: [
      "Company Formation Assistance",
      "LLC Formation Assistance",
      "Business Registration Guidance",
      "Business Plan Development",
      "Business Consulting",
      "Virtual Assistant Services",
      "Data Entry",
      "Customer Support",
      "Administrative Support",
      "Market Research",
    ],
  },
  {
    id: "cybersecurity-it",
    number: "12",
    title: "Cybersecurity, Cloud & IT",
    shortTitle: "Cybersecurity & IT",
    tagline:
      "Website security hardening, vulnerability assessments, cloud infrastructure, server management, DB ops, and backup recovery.",
    icon: "shield",
    subServices: [
      "Cybersecurity Services",
      "Website Security",
      "Security Audits",
      "Vulnerability Assessment",
      "Cloud Solutions",
      "Server Management",
      "IT Support",
      "Database Management",
      "Backup & Recovery",
    ],
  },
];

export const TOTAL_SUB_SERVICES = SERVICE_DIVISIONS.reduce(
  (sum, division) => sum + division.subServices.length,
  0
);

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "CS-01",
    slug: "kreative-pk",
    title: "Kreative.pk — Custom Shopify Theme Migration & Meta Ad Architecture",
    division: "Performance Media Buying & Web Development",
    region: "Pakistan • Cross-Border Retail",
    liveUrl: "https://kreative.pk",
    image: "/images/work/cs-01.png",
    summary:
      "Migrated off legacy themes to a custom-engineered Shopify OS 2.0 storefront paired with square-format Meta ad campaigns and streamlined product catalogs.",
    challenge:
      "Legacy theme scripts slowed mobile sessions, cluttered product collections hurt discovery, and paid social creatives lacked structured testing.",
    solution:
      "Engineered a custom Shopify Liquid rebuild with mobile-first checkout, restructured catalog taxonomy, and deployed a 1:1 square Meta Ads & CAPI testing system.",
    metrics: [
      { label: "Storefront Stack", value: "Custom OS 2.0" },
      { label: "Ad Creative Matrix", value: "1:1 Square Meta" },
      { label: "Checkout Flow", value: "Mobile-First" },
      { label: "Catalog Structure", value: "Streamlined UX" },
    ],
    stack: ["Shopify", "Custom Liquid", "Meta Ads", "Meta CAPI", "UI/UX Design"],
  },
  {
    id: "CS-02",
    slug: "international-ecommerce-payment-scaling",
    title:
      "International E-Commerce & Payment Gateway Scaling (Stripe/Payoneer/Multi-currency)",
    division: "E-Commerce Services & Payment Solutions",
    region: "US • Canada • UK • APAC",
    image: "/images/work/cs-02.png",
    summary:
      "Resolved cross-border payment gateway blocks and localized multi-currency checkouts across North America and Asia-Pacific storefronts.",
    challenge:
      "Single-currency checkouts and unverified payment setups blocked international expansion and caused preventable payment-step drop-offs.",
    solution:
      "Configured compliant Stripe, Payoneer, and Wise payout rails alongside localized Shopify Markets currencies, duties, and checkout trust flows.",
    metrics: [
      { label: "Payment Rails", value: "Stripe + Wise" },
      { label: "Settlement Stack", value: "Payoneer Multi" },
      { label: "Market Scope", value: "US • CA • APAC" },
      { label: "Checkout Mode", value: "Multi-Currency" },
    ],
    stack: [
      "Shopify Markets",
      "Stripe",
      "Payoneer",
      "Wise",
      "Payment Integration",
    ],
  },
  {
    id: "CS-03",
    slug: "china-sourcing-private-label-pipeline",
    title:
      "China Sourcing & Private Label Fulfillment Pipeline (1688/Alibaba to Global)",
    division: "China Sourcing & Dropshipping",
    region: "China → US, Malaysia & Japan",
    image: "/images/work/cs-03.png",
    summary:
      "Eliminated middleman markups by contracting vetted 1688 and Alibaba manufacturers with OEM/ODM packaging, batch QC, and DDP freight forwarding.",
    challenge:
      "Inconsistent supplier batches, generic packaging, and opaque middleman pricing compressed unit contribution margins and delayed restocks.",
    solution:
      "Established direct factory sourcing on 1688/Alibaba, instituted pre-shipment product inspection protocols, custom retail packaging, and global DDP lanes.",
    metrics: [
      { label: "Sourcing Desk", value: "1688 & Alibaba" },
      { label: "Manufacturing", value: "OEM & ODM" },
      { label: "Quality Gate", value: "Pre-Ship QC" },
      { label: "Logistics", value: "Global DDP" },
    ],
    stack: [
      "1688 Direct",
      "Alibaba",
      "OEM/ODM",
      "Product Inspection",
      "Freight Forwarding",
    ],
  },
  {
    id: "CS-04",
    slug: "ai-saas-workflow-automation",
    title:
      "AI & SaaS Workflow Automation (Custom Next.js + WhatsApp/CRM Agents)",
    division: "Software, App & AI Automation",
    region: "Global Multi-Hub Operations",
    image: "/images/work/cs-04.png",
    summary:
      "Engineered a custom Next.js TypeScript executive dashboard integrated with autonomous WhatsApp AI agents and automated CRM lead routing.",
    challenge:
      "Manual lead triage, disconnected spreadsheets, and delayed customer support across time zones stalled high-intent inquiries.",
    solution:
      "Built a custom Next.js web application connected to AI customer support chatbots, WhatsApp automation triggers, and unified CRM API pipelines.",
    metrics: [
      { label: "Web Platform", value: "Next.js + TS" },
      { label: "Messaging AI", value: "WhatsApp Agents" },
      { label: "Pipeline Sync", value: "CRM Automation" },
      { label: "Coverage", value: "24/7 Automated" },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "AI Agents",
      "WhatsApp API",
      "CRM Integration",
    ],
  },
];

export const PRICING_ROWS: PricingRow[] = [
  {
    id: "monthly-media-buying",
    packageName: "Monthly Media Buying",
    division: "Performance Media Buying & Paid Ads",
    marketRate: "$1,500–$2,500/mo",
    studioRate: "$1,125–$1,875/mo",
    savingsBadge: "25% Below Market",
    turnaround: "5-Day Launch",
    scopeSummary:
      "Meta, Google, TikTok & YouTube campaign management, CAPI tracking, testing sprints, and weekly ROAS telemetry.",
  },
  {
    id: "starter-storefront",
    packageName: "Starter Storefront",
    division: "Web Development & Shopify",
    marketRate: "$800–$1,200",
    studioRate: "$600–$900",
    savingsBadge: "25% Below Market",
    turnaround: "7–10 Days",
    scopeSummary:
      "Custom Shopify or WooCommerce setup, mobile-first layout, speed tuning, and checkout readiness.",
  },
  {
    id: "custom-software-saas",
    packageName: "Custom Software / SaaS",
    division: "Software, SaaS & Full-Stack Coding",
    marketRate: "$3,500–$8,000+",
    studioRate: "$2,625–$6,000+",
    savingsBadge: "25% Below Market",
    turnaround: "2–4 Weeks",
    scopeSummary:
      "Full-stack Next.js/TypeScript SaaS MVP, CRM/ERP dashboards, API integrations, and mobile apps.",
  },
  {
    id: "china-sourcing",
    packageName: "China Sourcing",
    division: "China Sourcing & Supply Chain",
    marketRate: "8%–10%",
    studioRate: "6%–7.5%",
    savingsBadge: "25% Below Market",
    turnaround: "5–12 Days",
    scopeSummary:
      "Direct 1688/Alibaba factory negotiation, sample consolidation, QC inspection, and DDP dispatch.",
  },
  {
    id: "ai-automation",
    packageName: "AI Automation",
    division: "AI Agents & Workflow Automation",
    marketRate: "$1,200–$2,000",
    studioRate: "$900–$1,500",
    savingsBadge: "25% Below Market",
    turnaround: "7–14 Days",
    scopeSummary:
      "Custom AI agents, WhatsApp/website chatbots, CRM workflow triggers, and automated triage.",
  },
  {
    id: "dedicated-va",
    packageName: "Dedicated VA",
    division: "Business & Company Services",
    marketRate: "$1,000–$1,400/mo",
    studioRate: "$750–$1,050/mo",
    savingsBadge: "25% Below Market",
    turnaround: "48h Onboarding",
    scopeSummary:
      "Trained full-time operator for product listings, customer support, order ops, and back-office admin.",
  },
];

export const PARTNERS: PartnerLead[] = [
  {
    seat: "Partner 01",
    role: "Managing Partner — Performance Media & Paid Ads",
    divisionScope: "Performance Media Buying & Growth",
    hub: "Canada",
    initials: "P1",
    image: "/images/team/p4.png",
    podTitle: "Paid Acquisition, SEO & Attribution Pod",
    teamRoles: [
      "Meta, TikTok, Google & YouTube Media Buyers",
      "Technical & Local SEO Engineers",
      "CAPI Tracking & CRO Analysts",
    ],
    focus:
      "High-ROAS Meta, Google, TikTok, YouTube, LinkedIn, and Amazon PPC scaling governed by contribution margin.",
  },
  {
    seat: "Partner 02",
    role: "Partner — Software House, Shopify & Full-Stack Coding",
    divisionScope: "Web, SaaS, Apps & Cybersecurity",
    hub: "Pakistan",
    initials: "P2",
    image: "/images/team/p3.png",
    podTitle: "Full-Stack Engineering, Shopify & Cloud Security Pod",
    teamRoles: [
      "Next.js, React, TypeScript & Node.js Engineers",
      "Shopify OS 2.0, Liquid & Headless Hydrogen Devs",
      "Mobile App (iOS/Android) & Security Auditors",
    ],
    focus:
      "Custom software, SaaS platforms, CRM/ERP builds, and Shopify migrations like Kreative.pk.",
  },
  {
    seat: "Partner 03",
    role: "Partner — Global E-Commerce & Payment Rails",
    divisionScope: "E-Commerce Services & Payment Solutions",
    hub: "United States",
    initials: "P3",
    image: "/images/team/p1.png",
    podTitle: "North America Commerce & Gateway Pod",
    teamRoles: [
      "Shopify Markets & Multi-Currency Architects",
      "Stripe, Payoneer & Wise Compliance Specialists",
      "Amazon FBA, Walmart & TikTok Shop Operators",
    ],
    focus:
      "Cross-border store architecture, Stripe/Payoneer/Wise setup, and global marketplace scaling.",
  },
  {
    seat: "Partner 04",
    role: "Partner — China Sourcing & Supply Chain",
    divisionScope: "China Sourcing & Dropshipping",
    hub: "Malaysia",
    initials: "P4",
    image: "/images/team/p2.png",
    podTitle: "1688 Sourcing, QC & Freight Pod",
    teamRoles: [
      "Bilingual 1688 / Alibaba Sourcing Agents",
      "Pre-Shipment Factory QC Inspectors",
      "OEM Packaging & DDP Logistics Coordinators",
    ],
    focus:
      "1688/Alibaba factory verification, OEM/ODM tooling, pre-shipment QC, and global DDP freight.",
  },
  {
    seat: "Partner 05",
    role: "Partner — AI Automation & Business Ops",
    divisionScope: "AI Automation & Company Services",
    hub: "India",
    initials: "P5",
    image: "/images/team/p5.png",
    podTitle: "AI Agents, CRM Workflows & Dedicated VA Pod",
    teamRoles: [
      "AI Chatbot & WhatsApp Automation Engineers",
      "CRM & ERP Workflow Integrators",
      "Dedicated E-Commerce VAs & Support Leads",
    ],
    focus:
      "Autonomous AI agents, WhatsApp/CRM workflows, LLC formation guidance, and dedicated VA pods.",
  },
  {
    seat: "Partner 06",
    role: "Partner — Branding, Video & Ad Creative Studio",
    divisionScope: "Branding, Video Production & Ad Copy",
    hub: "Japan",
    initials: "P6",
    image: "/images/team/p6.png",
    podTitle: "Brand Design, Motion Video & Copywriting Pod",
    teamRoles: [
      "UI/UX & Brand Identity Designers",
      "Reels, 2D/3D Motion & AI Video Editors",
      "UGC Script & Direct-Response Copywriters",
    ],
    focus:
      "Brand systems, 2D/3D/AI video production, UGC ad creatives, and high-converting copy.",
  },
];

export const REGIONAL_HUBS: RegionalHub[] = [
  {
    country: "United States",
    code: "US",
    timezone: "EST / PST",
    focus: "Enterprise client advisory, LLC & Stripe setup guidance, North American growth.",
  },
  {
    country: "Canada",
    code: "CA",
    timezone: "EST / PST",
    focus: "Performance media buying headquarters, Meta/Google scaling & CRO operations.",
  },
  {
    country: "Malaysia",
    code: "MY",
    timezone: "MYT (UTC+8)",
    focus: "ASEAN commerce corridors, 1688/Alibaba sourcing oversight, and DDP logistics.",
  },
  {
    country: "Japan",
    code: "JP",
    timezone: "JST (UTC+9)",
    focus: "UI/UX craft, brand design systems, motion graphics, and APAC quality standards.",
  },
  {
    country: "Pakistan",
    code: "PK",
    timezone: "PKT (UTC+5)",
    focus: "Core Next.js/TypeScript/Shopify software house engineering and flagship builds.",
  },
  {
    country: "India",
    code: "IN",
    timezone: "IST (UTC+5:30)",
    focus: "AI automation agents, CRM pipelines, SEO analytics, and dedicated VA delivery.",
  },
];

export const BUDGET_OPTIONS = [
  "$600 – $1,200 (Starter Scope)",
  "$1,200 – $3,000 (Media Buying / Growth)",
  "$3,000 – $7,500 (Full-Stack / Multi-Division)",
  "$7,500+ (Enterprise Software / Scale Retainer)",
] as const;
