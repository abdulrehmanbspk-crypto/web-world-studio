import { CONTACT_CONFIG } from "@/config/contact";
import { MEDIA } from "@/data/media";
import type {
  CapabilityPillar,
  FaqItem,
  GlobalHub,
  InsightArticle,
  ProcessStep,
} from "@/types/studio";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  isFounder?: boolean;
}

export const BRAND = {
  name: CONTACT_CONFIG.brandName,
  shortMark: CONTACT_CONFIG.shortMark,
  domain: CONTACT_CONFIG.displayDomain,
  websiteUrl: CONTACT_CONFIG.domain,
  email: CONTACT_CONFIG.email,
  whatsappNumber: CONTACT_CONFIG.phoneRaw,
  phoneDisplay: CONTACT_CONFIG.phoneDisplay,
  whatsappUrl: CONTACT_CONFIG.whatsappUrl,
  tagline: "Engineering Digital Success.",
  subheadline:
    "A global digital studio uniting high-converting web engineering and performance media buying for ambitious brands.",
  statusBadge: "Pakistan • Middle East • Global",
  copyright: "© 2026 Web World Studio. All rights reserved.",
  socials: CONTACT_CONFIG.socials,
};

export const TEAM_OVERVIEW =
  "Web World Studio is powered by a multidisciplinary team of web developers, performance marketers, brand strategists, and operations specialists serving clients across Pakistan, the Middle East, and international markets. Combining technical execution with commercial strategy, we deliver scalable digital products and measurable growth around the clock.";

export const TEAM_GROUP_IMAGE = "/images/team/team-group.jpg";

export const FOUNDER: TeamMember = {
  id: "abdul-rehman",
  name: "Abdul Rehman",
  role: "Founder, Media Buyer & Web Developer",
  bio: "Leads agency vision, web architecture, and performance media buying across Meta, Google, and TikTok. Combines technical development with data-driven acquisition to build high-converting digital ecosystems for global brands.",
  image: "/images/team/abdul-rehman.jpg",
  isFounder: true,
};

export const CORE_TEAM: TeamMember[] = [
  {
    id: "ghulam-ul-hassan",
    name: "Ghulam-ul-Hassan",
    role: "Client Relationship Manager, Accounts Manager & Project Coordinator",
    bio: "Acts as the primary point of contact for client accounts, aligning business goals with project milestones. Ensures clear communication, smooth onboarding, and long-term client satisfaction from kickoff to delivery.",
    image: "/images/team/ghulam-ul-hassan.jpg",
  },
  {
    id: "zafran",
    name: "Zafran",
    role: "Operations Manager & Full-Stack Development Manager",
    bio: "Oversees daily agency operations and directs the full-stack engineering pipeline across web and e-commerce builds. Maintains clean technical architecture, code standards, and reliable sprint execution.",
    image: "/images/team/zafran.jpg",
  },
  {
    id: "kashan-butt",
    name: "Kashan Butt",
    role: "Partnership & Growth Manager",
    bio: "Drives strategic alliances, B2B outreach, and international market expansion for the studio. Focuses on building long-term agency partnerships and unlocking new revenue channels.",
    image: "/images/team/kashan-butt.jpg",
  },
  {
    id: "hammad-ali",
    name: "Hammad Ali",
    role: "Workflow Coordinator & Project Delivery Supervisor",
    bio: "Manages internal production workflows, team coordination, and milestone tracking across active deliverables. Ensures every project passes quality checks and ships on schedule.",
    image: "/images/team/hammad-ali.jpg",
  },
  {
    id: "hassan-malik",
    name: "Hassan Malik",
    role: "Brand Strategist & Client Growth Lead",
    bio: "Develops brand positioning, messaging frameworks, and go-to-market strategies that help clients stand out in competitive markets. Turns audience insights into scalable brand identities built for conversion.",
    image: "/images/team/hassan-malik.jpg",
  },
  {
    id: "museeb-ahmed",
    name: "Museeb Ahmed",
    role: "Technical Support Lead",
    bio: "Heads post-launch maintenance, troubleshooting, and platform stability across client deployments. Delivers fast, reliable technical resolution to keep client operations running without interruption.",
    image: "/images/team/museeb-ahmed.jpg",
  },
  {
    id: "muhammad-khan",
    name: "Muhammad Khan",
    role: "Operations Partner (Pakistan)",
    bio: "Directs on-ground operations, regional logistics, and local coordination across Pakistan. Bridges physical execution with the studio's remote workflows to support seamless regional delivery.",
    image: "/images/team/muhammad-khan.jpg",
  },
];

export const GLOBAL_HUBS: GlobalHub[] = [
  {
    city: "Wah Cantt / Islamabad",
    region: "Punjab, Pakistan (HQ)",
    timezone: "PKT (UTC+5)",
    focus: "Engineering Core, Media Buying & Physical Studio",
    addressLine:
      "Street No. 53, Muslim Abad, Askari Chowk • 12 PM – 12 AM PKT Meetings",
  },
  {
    city: "Middle East Desk",
    region: "UAE • KSA • Oman",
    timezone: "GST / AST",
    focus: "GCC E-Commerce, Paid Social & Retail Growth",
    addressLine: "Remote 24/7 delivery across Dubai, Riyadh & Muscat",
  },
  {
    city: "Americas & UK",
    region: "USA • UK • Canada",
    timezone: "EST / GMT",
    focus: "US LLC Structuring, Custom Apps & Shopify Scaling",
    addressLine: "Cross-border strategy & 24/7 campaign operations",
  },
  {
    city: "Europe & Supply Chain",
    region: "Germany • China",
    timezone: "CET / CST",
    focus: "International Web Engineering & China Sourcing",
    addressLine: "Factory vetting, private label & global product support",
  },
];

export const TECH_STACK = [
  "Meta Ads",
  "Google Ads",
  "TikTok Ads",
  "Shopify",
  "Next.js",
  "Stripe",
  "Klaviyo",
  "WordPress",
  "Vercel",
  "Figma",
  "OpenAI",
  "GA4 / CAPI",
];

export const IMPACT_METRICS = [
  {
    value: 9,
    suffix: "+",
    label: "Core Specialists",
    detail: "Engineering, Media, Brand & Ops",
  },
  {
    value: 99,
    suffix: "/100",
    label: "Speed Standard",
    detail: "Core Web Vitals focused",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Remote Coverage",
    detail: "Pakistan • Middle East • Global",
  },
  {
    value: 31,
    suffix: "+",
    label: "Launch Services",
    detail: "Transparent PKR / USD pricing",
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: "performance-media",
    index: "01",
    title: "Performance Media Buying",
    shortTitle: "Performance Media",
    summary: "Meta, Google & TikTok Ads, Scaling & Tracking",
    description:
      "We treat paid acquisition like software engineering. Every ad account runs on server-side conversion tracking, disciplined creative testing sprints, and clean budget allocation toward measurable growth.",
    highlights: [
      "Meta (Facebook & Instagram), TikTok, Google, YouTube, Snapchat & LinkedIn Ads",
      "Server-side CAPI, GA4, Pixel deduplication & attribution hygiene",
      "Hook-angle creative matrices and structured testing cycles",
      "Launch-ready setups starting from PKR 10,000 / USD 125",
    ],
    metrics: [
      { label: "Coverage", value: "24/7" },
      { label: "Optimization cadence", value: "Daily" },
    ],
    targetCategory: "paid-media-growth",
    media: MEDIA.capabilities.mediaBuying,
  },
  {
    id: "web-product-engineering",
    index: "02",
    title: "Web & Product Engineering",
    shortTitle: "Web Engineering",
    summary: "Next.js, Custom Code, High-Speed Landing Pages",
    description:
      "Slow templates hurt paid traffic efficiency. We engineer bespoke Next.js sites, business platforms, marketplaces, and custom web applications built for fast real-world performance.",
    highlights: [
      "Business websites, landing pages & full-stack custom web apps",
      "Payment gateways, CRM webhooks, APIs & business integrations",
      "Speed optimization, bug fixes & clean DNS/hosting CI/CD pipelines",
      "Launch prices starting from PKR 3,500 / USD 30 for fixes",
    ],
    metrics: [
      { label: "Performance target", value: "99/100" },
      { label: "Architecture", value: "Edge-first" },
    ],
    targetCategory: "web-apps",
    media: MEDIA.capabilities.webEngineering,
  },
  {
    id: "ecommerce-shopify",
    index: "03",
    title: "E-Commerce & Shopify Systems",
    shortTitle: "Shopify & Commerce",
    summary: "Storefront Architecture, CRO, Payment Setup",
    description:
      "End-to-end commerce ecosystems built to turn clicks into customers — spanning Shopify, WooCommerce, dropshipping, product listings, China sourcing, and monthly store care.",
    highlights: [
      "Turnkey Shopify builds, CRO redesigns & WooCommerce stores",
      "Product listing optimization (50 SKUs) & dropshipping sync",
      "China sourcing, private label & Amazon/eBay marketplace guidance",
      "Ongoing monthly store care & checkout conversion support",
    ],
    metrics: [
      { label: "Checkout focus", value: "Low-friction" },
      { label: "Mobile-first", value: "100%" },
    ],
    targetCategory: "ecommerce",
    media: MEDIA.capabilities.ecommerce,
  },
  {
    id: "brand-uiux",
    index: "04",
    title: "Brand Identity & UI/UX Design",
    shortTitle: "Brand & UI/UX",
    summary: "Design Systems, High-Converting Interfaces",
    description:
      "First impressions build trust before a visitor reads a paragraph. We craft minimal, unmistakable identities and modular Figma UI/UX systems that translate seamlessly into production code.",
    highlights: [
      "Logos, typography pairings, color systems & full brand kits",
      "5-screen Figma UI/UX sprints with interactive prototypes",
      "Editorial design systems ready for engineering handoff",
      "Creative direction for landing pages, social & packaging",
    ],
    metrics: [
      { label: "Accessibility baseline", value: "WCAG AA" },
      { label: "Component reuse", value: "Modular" },
    ],
    targetCategory: "branding-uiux",
    media: MEDIA.capabilities.brandDesign,
  },
  {
    id: "retention-email",
    index: "05",
    title: "Retention & Email Marketing",
    shortTitle: "Retention & AI",
    summary: "Automated Flows, Lifecycle Campaigns",
    description:
      "Acquisition creates momentum; retention compounds value. We wire automated email and WhatsApp flows alongside practical AI workflows so your brand stays responsive around the clock.",
    highlights: [
      "Welcome, abandoned cart, browse recovery & post-purchase flows",
      "WhatsApp broadcast workflows & segmented lifecycle campaigns",
      "AI tools setup & live team training for support and operations",
      "Technical SEO & compounding organic search foundations",
    ],
    metrics: [
      { label: "Lifecycle coverage", value: "Automated" },
      { label: "Channels", value: "Email + WA" },
    ],
    targetCategory: "business-ai",
    media: MEDIA.capabilities.retention,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Discover & Scope",
    duration: "Day 1–2",
    summary:
      "Select Launch Price products in /cart or send a multi-item custom inquiry via /quote. We align on market, tracking, and deliverables before starting.",
    deliverables: [
      "Audit of current site, store, or ad account",
      "Clear asset & access prep checklist",
      "Locked timeline & PKR / USD milestone confirmation",
    ],
  },
  {
    index: "02",
    title: "Architect & Design",
    duration: "Day 2–5",
    summary:
      "We map information architecture, conversion copy flow, visual identity direction, and campaign funnel structure so every pixel earns its place.",
    deliverables: [
      "Wireframe / Figma direction & token system",
      "Offer messaging & funnel architecture",
      "Clear client review checkpoints",
    ],
  },
  {
    index: "03",
    title: "Build & Integrate",
    duration: "Week 1–3",
    summary:
      "Clean engineering, responsive QA, payment gateway testing, server-side pixels, and production deployment directly to your hosting or Shopify.",
    deliverables: [
      "Mobile-first build & speed optimization",
      "Payments, CRM, email/WhatsApp & Pixel CAPI",
      "Cross-browser QA & live staging review",
    ],
  },
  {
    index: "04",
    title: "Launch & Scale",
    duration: "Post-launch",
    summary:
      "We push live cleanly, hand over full account ownership, and support ongoing ad optimization, SEO, and monthly store care.",
    deliverables: [
      "DNS/SSL go-live verification & full handover",
      "Creative testing & budget pacing guidance",
      "24/7 remote technical support & maintenance",
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Pricing",
    question: "What does 'Launch price' mean, and are there hidden fees?",
    answer:
      "Launch prices are our transparent introductory studio rates listed side-by-side in PKR and USD. Third-party pass-through costs—like domain/hosting renewals (actual cost + setup fee) or official government filing fees for US LLC / NTN / PSEB registration—are always kept separate and never hidden.",
  },
  {
    id: "faq-2",
    category: "Pricing",
    question: "What is the difference between /cart and /quote?",
    answer:
      "Use /services and /cart to add fixed-price services directly and place a streamlined order with our transparent payment details. Use /quote when you want to select multiple products and services together, share custom requirements, and request a tailored combined proposal.",
  },
  {
    id: "faq-3",
    category: "Pricing",
    question: "What payment methods and milestone terms do you accept?",
    answer:
      "We accept JazzCash (03165384848), JS Bank, Zindigi by JS, Bank Transfer / IBAN, Payoneer, and Wise. Standard engagements follow a 50% advance / 50% on delivery milestone structure.",
  },
  {
    id: "faq-4",
    category: "Process",
    question: "Where are you based and what are your working hours?",
    answer:
      "Our studio hub is at Street No. 53, Muslim Abad, Askari Chowk, Wah Cantt, Islamabad / Punjab, Pakistan. We provide 24/7 remote support worldwide and host physical studio meetings from 12:00 PM – 12:00 AM PKT across Pakistan, Middle East (UAE, KSA, Oman), UK, USA, Germany, China, and Canada time zones.",
  },
  {
    id: "faq-5",
    category: "Launch & Support",
    question: "Will I own my code, domain, ad accounts, and store?",
    answer:
      "100%. Every domain, GitHub repository, hosting deployment, Shopify store, Figma file, and ad account stays under your ownership with complete handover upon milestone settlement.",
  },
  {
    id: "faq-6",
    category: "Launch & Support",
    question: "How do ad spend and government fees work?",
    answer:
      "Ad spend is paid directly inside your Meta, Google, TikTok, Snapchat, YouTube, or LinkedIn ad account—our listed Launch price covers campaign setup, tracking, and strategy. Government fees for US LLC or NTN/PSEB filings are paid strictly at official authority rates.",
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "why-unified-code-and-media-beats-split-agencies",
    category: "Growth Architecture",
    title: "Why Uniting Custom Engineering and Paid Media Beats Split Agencies",
    excerpt:
      "Every millisecond of page lag and every dropped CAPI event quietly taxes your ad budget. Here is how integrated execution improves acquisition.",
    readTime: "6 min read",
    date: "Dec 2026",
    author: {
      name: "Abdul Rehman",
      role: "Founder, Media Buyer & Web Developer",
    },
    media: MEDIA.insights.conversionArchitecture,
    sections: [
      {
        heading: "The hidden tax between your ad account and your codebase",
        body: [
          "Most brands buy media through one agency, build their site through a separate vendor, and patch analytics later. When performance dips, the media buyer blames the landing page while the developer blames ad targeting.",
          "In reality, paid performance is a single system: creative hook → click velocity → page render speed → conversion UX → server-side attribution signal back to the ad platform.",
        ],
      },
      {
        heading: "Signal hygiene comes before scaling budgets",
        body: [
          "Before raising daily spend on Meta, TikTok, or Google, confirm your browser pixels and server-side CAPI events deduplicate cleanly. Accurate purchase and lead events give bidding algorithms reliable optimization signals.",
          "Pairing fast landing pages with clear offer hierarchy immediately lowers bounce rate and strengthens conversion efficiency.",
        ],
      },
      {
        heading: "How to structure your first sprint",
        body: [
          "Lock positioning, speed, and tracking first; launch clean landing templates and creative angle variants second; then isolate winning hooks and automate email/WhatsApp follow-up.",
        ],
      },
    ],
  },
  {
    slug: "core-web-vitals-revenue-impact-nextjs",
    category: "Engineering",
    title: "Sub-Second Stores: How Next.js & Clean Speed Work Lift Conversion",
    excerpt:
      "Practical playbook for eliminating script bloat, tuning LCP images, and turning mobile visitors into buyers without sacrificing visual craft.",
    readTime: "5 min read",
    date: "Nov 2026",
    author: {
      name: "Zafran",
      role: "Operations & Full-Stack Development Manager",
    },
    media: MEDIA.insights.edgeSpeed,
    sections: [
      {
        heading: "Luxury visuals do not require sluggish bundles",
        body: [
          "High-resolution dark editorial sites often stall because they load uncompressed hero videos synchronously, block rendering with heavy widgets, and ship oversized animation bundles across every route.",
          "Modern Next.js App Router renders clean HTML immediately, streams progressive media with crisp poster fallbacks, and isolates interactive motion to lightweight client islands.",
        ],
      },
      {
        heading: "Three fixes that move the needle immediately",
        body: [
          "First, preload only the hero focal media and defer offscreen assets. Second, audit every tracking script and app embed—unused storefront plugins frequently add seconds of mobile main-thread delay. Third, verify real 4G mobile behavior.",
        ],
      },
      {
        heading: "Turn speed into an ongoing habit",
        body: [
          "Every campaign launch introduces new assets and pixels. Running periodic speed and bug-fix sweeps keeps your storefront responsive ahead of peak seasonal demand.",
        ],
      },
    ],
  },
  {
    slug: "launching-cross-border-ecommerce-pk-to-uk-uae-us",
    category: "Playbook",
    title: "Cross-Border Launch Blueprint: Selling Globally From Day One",
    excerpt:
      "From entity structuring (US LLC / NTN & PSEB) to payment readiness, sourcing, and GCC/UK/US positioning—a practical founder roadmap.",
    readTime: "7 min read",
    date: "Nov 2026",
    author: {
      name: "Hassan Malik",
      role: "Brand Strategist & Client Growth Lead",
    },
    media: MEDIA.insights.mediaCreative,
    sections: [
      {
        heading: "Structure payments and trust before spending on ads",
        body: [
          "International shoppers decide within seconds whether a brand feels global and trustworthy. Clean legal policies, clear payment options, transparent delivery notes, and cohesive visual identity reduce checkout hesitation.",
          "Founders building from Pakistan often unlock global payment rails by pairing local compliance (NTN / PSEB / company registration) with structured US LLC formation and merchant verification.",
        ],
      },
      {
        heading: "Match acquisition channels to market behavior",
        body: [
          "Across the UAE, KSA, and Oman, mobile-first Snapchat, Instagram, and TikTok creatives drive strong engagement. Across the UK, USA, Germany, and Canada, Meta creative testing plus high-intent Google Search/Shopping and email retention anchor durable growth.",
        ],
      },
      {
        heading: "Start modular, reinvest from signal",
        body: [
          "Launch with the exact building blocks you need—identity, storefront, payments, tracking, and a focused acquisition channel—then expand into custom apps, sourcing, and multi-channel media as traction grows.",
        ],
      },
    ],
  },
];
