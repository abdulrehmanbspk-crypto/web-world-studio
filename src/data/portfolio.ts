export type PortfolioFilter =
  | "All"
  | "E-Commerce"
  | "Paid Media"
  | "Web Engineering";

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  clientLabel: string;
  categories: Exclude<PortfolioFilter, "All">[];
  primaryCategoryLabel: string;
  liveUrl?: string;
  liveLabel?: string;
  previewImage: string;
  previewVideo?: string;
  previewAlt: string;
  overview: string;
  challenge: string;
  solution: string;
  scope: string[];
  deliverables: string[];
  tags: string[];
  relatedServiceIds: string[];
  featuredServiceId: string;
  layout: "wide" | "tall";
}

export const PORTFOLIO_FILTERS: PortfolioFilter[] = [
  "All",
  "E-Commerce",
  "Paid Media",
  "Web Engineering",
];

/**
 * Flagship real portfolio builds.
 * Drop actual PNG/JPG screenshots into /public/portfolio/ anytime and update previewImage.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "kreative-pk",
    slug: "kreative-pk",
    title: "Kreative.pk",
    clientLabel: "kreative.pk",
    categories: ["E-Commerce", "Paid Media"],
    primaryCategoryLabel: "E-Commerce & Paid Media",
    liveUrl: "https://kreative.pk",
    liveLabel: "kreative.pk",
    previewImage:
      "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1600&q=80",
    previewVideo: "https://assets.mixkit.co/videos/50598/50598-720.mp4",
    previewAlt:
      "Kreative.pk illuminated custom LED neon signage and Shopify storefront architecture",
    overview:
      "Custom Shopify storefront architecture and Meta performance advertising for custom LED neon signs, illuminated commercial boards, and acrylic/MDF wall art.",
    challenge:
      "Custom signage buyers need an intuitive customization flow and fast mobile clarity before committing to made-to-order purchases from social ads.",
    solution:
      "Migrated onto a streamlined Shopify theme with structured product customization UX, fast mobile product pages, and clean Meta conversion campaign tracking.",
    scope: [
      "Clean Shopify theme migration & storefront optimization",
      "Product customization UX for custom LED neon, acrylic & MDF signage",
      "Meta Pixel / CAPI tracking and conversion advertising",
    ],
    deliverables: [
      "Custom Shopify Storefront",
      "Sign Customization UX Flow",
      "Meta Conversion Campaigns",
      "Mobile Checkout Optimization",
    ],
    tags: ["Shopify", "Conversion UX", "Meta Ads"],
    relatedServiceIds: [
      "shopify-store",
      "shopify-redesign",
      "facebook-instagram-ads",
    ],
    featuredServiceId: "shopify-store",
    layout: "wide",
  },
  {
    id: "multi-channel-paid-acquisition",
    slug: "multi-channel-paid-acquisition",
    title: "Multi-Channel Paid Acquisition",
    clientLabel: "Agency & E-Commerce Growth",
    categories: ["Paid Media"],
    primaryCategoryLabel: "Paid Media",
    previewImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    previewVideo: "https://assets.mixkit.co/videos/44074/44074-720.mp4",
    previewAlt:
      "Performance media creative production and multi-channel acquisition reporting",
    overview:
      "Full-funnel performance media buying across Meta, Google, and TikTok designed for qualified lead generation, creative testing, and scalable acquisition.",
    challenge:
      "Fragmented ad testing, weak conversion signal hygiene, and rising CPMs stall growth when creative iteration and landing tracking aren't synchronized.",
    solution:
      "Built structured prospecting and retargeting architectures across Meta, Google Search/Shopping, and TikTok paired with clean GA4/CAPI tracking and systematic creative testing.",
    scope: [
      "Cross-channel audience & funnel architecture",
      "Weekly ad creative testing matrix & angle iteration",
      "Conversion tracking hygiene & disciplined budget scaling",
    ],
    deliverables: [
      "Meta, Google & TikTok Campaign Architecture",
      "Pixel / CAPI & GA4 Tracking Setup",
      "Creative Testing Roadmap",
      "Weekly Optimization & Pacing",
    ],
    tags: ["Meta Ads", "Google Ads", "TikTok Ads", "Analytics"],
    relatedServiceIds: [
      "facebook-instagram-ads",
      "google-ads",
      "tiktok-ads",
    ],
    featuredServiceId: "facebook-instagram-ads",
    layout: "tall",
  },
  {
    id: "international-service-marketplace",
    slug: "international-service-marketplace",
    title: "Two-Sided International Service Marketplace",
    clientLabel: "Marketplace Platform",
    categories: ["Web Engineering"],
    primaryCategoryLabel: "Web Engineering",
    previewImage:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80",
    previewVideo: "https://assets.mixkit.co/videos/1781/1781-720.mp4",
    previewAlt:
      "Full-stack two-sided service marketplace engineering and portal architecture",
    overview:
      "Scalable digital marketplace platform engineered with dedicated service storefronts, specialist profiles, and an interactive client bidding and proposal flow.",
    challenge:
      "Two-sided service marketplaces break down when onboarding, proposal comparison, and role separation feel cluttered for non-technical buyers and specialists.",
    solution:
      "Architected separate role-based portals for clients and specialists featuring structured service storefronts, profile verification layouts, and streamlined bidding workflows.",
    scope: [
      "Full-stack application architecture & database modeling",
      "Dedicated client & specialist role-based portals",
      "Interactive bidding, proposal submission & modern editorial UI",
    ],
    deliverables: [
      "Full-Stack Marketplace App",
      "Specialist Profile & Storefront System",
      "Client Bidding & Proposal Flow",
      "Modular UI Component Library",
    ],
    tags: ["Full-Stack", "Marketplace UX", "Bidding Engine"],
    relatedServiceIds: [
      "custom-web-app",
      "ui-ux-5-screens",
      "business-integrations",
    ],
    featuredServiceId: "custom-web-app",
    layout: "tall",
  },
  {
    id: "web-world-studio-platform",
    slug: "web-world-studio-platform",
    title: "Web World Studio Digital Platform",
    clientLabel: "www.webworldstudio.com",
    categories: ["Web Engineering"],
    primaryCategoryLabel: "Web Engineering",
    liveUrl: "https://www.webworldstudio.com",
    liveLabel: "webworldstudio.com",
    previewImage:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80",
    previewVideo: "https://assets.mixkit.co/videos/914/914-720.mp4",
    previewAlt:
      "Web World Studio Next.js editorial agency platform and workspace",
    overview:
      "High-performance agency web platform with a modular service catalog, interactive Cart & Custom Quote workflows, and multi-market positioning.",
    challenge:
      "Agencies often hide pricing behind vague forms, causing friction for both quick-sprint buyers and custom multi-service enterprise inquiries.",
    solution:
      "Built a Next.js App Router platform uniting a dual-currency (PKR / USD) service catalog, dedicated /cart ordering, a separate /quote builder, and full technical SEO infrastructure.",
    scope: [
      "Editorial design system & responsive Next.js architecture",
      "Interactive /cart checkout & separate /quote multi-service selector",
      "Technical SEO (metadata, sitemap.xml, robots.txt, JSON-LD) & Web3Forms integration",
    ],
    deliverables: [
      "Next.js App Router Platform",
      "Dual-Flow /cart & /quote Systems",
      "Technical SEO & Analytics Hooks",
      "Production Vercel Deployment",
    ],
    tags: ["Next.js / React", "Design System", "Technical SEO"],
    relatedServiceIds: [
      "business-website",
      "custom-web-app",
      "seo",
    ],
    featuredServiceId: "business-website",
    layout: "wide",
  },
];
