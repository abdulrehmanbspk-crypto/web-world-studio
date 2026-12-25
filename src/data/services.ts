import type {
  CurrencyView,
  ServiceBundle,
  ServiceCategory,
  ServiceItem,
} from "@/types/studio";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "web-apps",
    index: "01",
    title: "Web & Product Engineering",
    subtitle: "Websites, custom apps, integrations & speed",
    description:
      "Fast, conversion-engineered websites and custom web applications built on modern cloud infrastructure.",
  },
  {
    id: "ecommerce",
    index: "02",
    title: "E-Commerce & Store Systems",
    subtitle: "Shopify, WooCommerce, dropshipping & care",
    description:
      "High-converting storefronts, checkout optimization, payment gateways, and ongoing store operations.",
  },
  {
    id: "branding-uiux",
    index: "03",
    title: "Branding & UI/UX Design",
    subtitle: "Identity systems, interfaces & brand kits",
    description:
      "Visual identities and modular interface systems crafted to elevate trust and drive measurable action.",
  },
  {
    id: "paid-media-growth",
    index: "04",
    title: "Performance Media & Growth",
    subtitle: "Meta, TikTok, Google, YouTube, SEO & retention",
    description:
      "Full-funnel acquisition, creative testing, organic visibility, and automated retention flows.",
  },
  {
    id: "sourcing-marketplaces",
    index: "05",
    title: "Sourcing, Marketplaces & Retail",
    subtitle: "China sourcing, Amazon/eBay, QR menus & POS",
    description:
      "Supply-chain execution, marketplace listing architecture, and modern hospitality/retail point-of-sale setups.",
  },
  {
    id: "business-ai",
    index: "06",
    title: "Entity Setup & AI Enablement",
    subtitle: "US LLC, NTN/PSEB registration & AI workflows",
    description:
      "Cross-border business formation assistance, compliance registration, and hands-on AI team training.",
  },
];

export const SERVICES: ServiceItem[] = [
  // --- 01 Web & Product Engineering ---
  {
    id: "business-website",
    name: "Business website",
    category: "web-apps",
    shortDesc:
      "Responsive multi-section company website engineered for speed, SEO clarity, and inbound lead capture.",
    deliverables: [
      "Up to 5 responsive pages",
      "Lead form & WhatsApp integration",
      "Core Web Vitals & basic on-page SEO",
      "Deployment & SSL setup",
    ],
    pricingModel: "fixed",
    pkr: 10000,
    usd: 100,
    priceLabel: "Launch price",
    turnaround: "5–7 days",
    badge: "Most popular",
    clientPrep: [
      "Company profile, services & contact details",
      "Logo files and brand color preference",
      "Domain / hosting access (or add Domain & hosting setup)",
    ],
    recommendedIds: ["logo-brand-kit", "domain-hosting-setup", "seo"],
  },
  {
    id: "custom-web-app",
    name: "Custom web app",
    category: "web-apps",
    shortDesc:
      "Tailored Next.js / full-stack web application with authentication, dashboards, APIs, and scalable architecture.",
    deliverables: [
      "Architecture & database schema",
      "Responsive frontend + backend APIs",
      "Role-based auth & admin dashboard",
      "Production Vercel/cloud deployment",
    ],
    pricingModel: "fixed",
    pkr: 40000,
    usd: 400,
    priceLabel: "Launch price",
    turnaround: "3–5 weeks",
    badge: "Flagship",
    clientPrep: [
      "Core feature list & user roles",
      "Reference apps or wireframes if available",
      "Third-party API credentials (payments, email, SMS)",
    ],
    recommendedIds: [
      "ui-ux-5-screens",
      "business-integrations",
      "payment-gateway-integration",
    ],
  },
  {
    id: "speed-bug-fixing",
    name: "Speed and bug fixing",
    category: "web-apps",
    shortDesc:
      "Diagnostic sweep and hands-on fixes for slow load times, broken layouts, scripts, or checkout issues.",
    deliverables: [
      "Performance & error audit",
      "Script, image & caching optimization",
      "Responsive / functional bug fixes",
      "Before/after benchmark check",
    ],
    pricingModel: "fixed",
    pkr: 3500,
    usd: 30,
    priceLabel: "Launch price",
    turnaround: "24–72 hours",
    clientPrep: [
      "List of bugs or slow page URLs",
      "Admin / repo / hosting access",
    ],
    recommendedIds: ["seo", "store-care-monthly"],
  },
  {
    id: "domain-hosting-setup",
    name: "Domain and hosting setup",
    category: "web-apps",
    shortDesc:
      "End-to-end DNS configuration, SSL provisioning, deployment pipeline, and domain email routing.",
    deliverables: [
      "Domain DNS & nameserver setup",
      "Hosting & GitHub CI/CD connection",
      "HTTPS/SSL & redirects verification",
      "Business email DNS records (SPF/DKIM)",
    ],
    pricingModel: "plus_actual_cost",
    pkr: 1500,
    usd: 15,
    priceLabel: "Launch price",
    pricePrefix: "actual cost +",
    turnaround: "24 hours",
    clientPrep: [
      "Preferred domain name(s)",
      "Registrar / hosting account ownership info",
    ],
    recommendedIds: ["business-website", "shopify-store"],
  },
  {
    id: "business-integrations",
    name: "Business integrations",
    category: "web-apps",
    shortDesc:
      "Connect CRMs, Google Sheets, Slack, WhatsApp APIs, shipping couriers, and internal webhooks reliably.",
    deliverables: [
      "Workflow mapping & data sync logic",
      "API/webhook integration & testing",
      "Error logging & retry handling",
      "Team handover walkthrough",
    ],
    pricingModel: "fixed",
    pkr: 7500,
    usd: 75,
    priceLabel: "Launch price",
    turnaround: "3–5 days",
    clientPrep: [
      "Source & destination app accounts",
      "Trigger rules and field mapping notes",
    ],
    recommendedIds: ["email-whatsapp-marketing", "ai-tools-setup"],
  },
  {
    id: "payment-gateway-integration",
    name: "Payment gateway integration",
    category: "web-apps",
    shortDesc:
      "Seamless checkout wiring for Stripe, PayPal, local card processors, bank transfers, and COD verification.",
    deliverables: [
      "Gateway SDK / webhook integration",
      "Sandbox & live transaction testing",
      "Order confirmation & refund states",
      "Security & checkout UX checks",
    ],
    pricingModel: "fixed",
    pkr: 5000,
    usd: 50,
    priceLabel: "Launch price",
    turnaround: "2–4 days",
    clientPrep: [
      "Approved merchant account keys",
      "Supported currencies & tax preferences",
    ],
    recommendedIds: ["shopify-store", "us-llc-filing"],
  },

  // --- 02 E-Commerce & Store Systems ---
  {
    id: "shopify-store",
    name: "Shopify store",
    category: "ecommerce",
    shortDesc:
      "Turnkey Shopify storefront built for conversion velocity, crisp mobile UX, and clean collection architecture.",
    deliverables: [
      "Theme setup & custom brand styling",
      "Collections, navigation & policy pages",
      "Cart drawer & checkout optimization",
      "Analytics & pixel integration",
    ],
    pricingModel: "fixed",
    pkr: 20000,
    usd: 200,
    priceLabel: "Launch price",
    turnaround: "7–10 days",
    badge: "Best seller",
    clientPrep: [
      "Brand logo, colors & photography",
      "Product catalog spreadsheet or images",
      "Shipping zones & payment method preference",
    ],
    recommendedIds: [
      "product-listing-50",
      "payment-gateway-integration",
      "facebook-instagram-ads",
    ],
  },
  {
    id: "shopify-redesign",
    name: "Shopify redesign",
    category: "ecommerce",
    shortDesc:
      "High-impact visual and CRO overhaul of an existing Shopify store to lift conversion rate and AOV.",
    deliverables: [
      "UX & conversion bottleneck audit",
      "Modernized homepage, PDP & cart layout",
      "Mobile-first typography & speed tuning",
      "Safe staging launch with zero downtime",
    ],
    pricingModel: "fixed",
    pkr: 12500,
    usd: 125,
    priceLabel: "Launch price",
    turnaround: "5–8 days",
    clientPrep: [
      "Shopify collaborator access",
      "Current pain points & target competitors",
    ],
    recommendedIds: ["speed-bug-fixing", "email-whatsapp-marketing"],
  },
  {
    id: "wordpress-woocommerce",
    name: "WordPress / WooCommerce",
    category: "ecommerce",
    shortDesc:
      "Flexible WooCommerce online store with clean theme engineering, categories, checkout, and easy admin control.",
    deliverables: [
      "WordPress & WooCommerce installation",
      "Custom styled storefront & shop filters",
      "Shipping, tax & checkout configuration",
      "Security hardening & backup setup",
    ],
    pricingModel: "fixed",
    pkr: 17500,
    usd: 175,
    priceLabel: "Launch price",
    turnaround: "7–12 days",
    clientPrep: [
      "Hosting / cPanel or WP admin access",
      "Product list & pricing sheet",
      "Brand assets & policy copy",
    ],
    recommendedIds: ["product-listing-50", "seo", "store-care-monthly"],
  },
  {
    id: "dropshipping-store-setup",
    name: "Dropshipping store setup",
    category: "ecommerce",
    shortDesc:
      "Ready-to-test dropshipping storefront with supplier sync, winning-product layout, and conversion trust stack.",
    deliverables: [
      "Niche or branded storefront build",
      "Supplier app & order fulfillment sync",
      "Bundle/upsell & review widgets",
      "Pixel & conversion tracking readiness",
    ],
    pricingModel: "fixed",
    pkr: 20000,
    usd: 200,
    priceLabel: "Launch price",
    turnaround: "7–10 days",
    clientPrep: [
      "Target market & niche direction",
      "Supplier platform preference (AliExpress/CJ/Private)",
    ],
    recommendedIds: ["china-sourcing", "tiktok-ads", "facebook-instagram-ads"],
  },
  {
    id: "product-listing-50",
    name: "Product listing (50)",
    category: "ecommerce",
    shortDesc:
      "Structured upload and optimization of up to 50 products including titles, variants, pricing, and clean SEO tags.",
    deliverables: [
      "Up to 50 SKUs uploaded & formatted",
      "Variant options, SKUs & collection tags",
      "SEO-friendly titles & meta descriptions",
      "Image resizing & alt text pass",
    ],
    pricingModel: "fixed",
    pkr: 4000,
    usd: 38,
    priceLabel: "Launch price",
    turnaround: "2–4 days",
    clientPrep: [
      "Product images folder",
      "CSV/Sheet with titles, prices, variants & stock",
    ],
    recommendedIds: ["shopify-store", "wordpress-woocommerce"],
  },
  {
    id: "store-care-monthly",
    name: "Store care, monthly",
    category: "ecommerce",
    shortDesc:
      "Ongoing maintenance covering updates, minor design edits, uptime monitoring, and quick support.",
    deliverables: [
      "Monthly speed, theme & app health check",
      "Banner/text & minor layout updates",
      "Backup verification & bug patching",
      "Priority WhatsApp/email support",
    ],
    pricingModel: "monthly",
    pkr: 4000,
    usd: 50,
    priceLabel: "Launch price",
    priceSuffix: "/ month",
    turnaround: "Ongoing monthly",
    clientPrep: [
      "Collaborator / admin access",
      "Monthly promo calendar or update requests",
    ],
    recommendedIds: ["speed-bug-fixing", "social-media-management"],
  },

  // --- 03 Branding & UI/UX Design ---
  {
    id: "ui-ux-5-screens",
    name: "UI/UX (5 screens)",
    category: "branding-uiux",
    shortDesc:
      "High-craft Figma UI/UX design for 5 key web or mobile screens with component states and developer handoff.",
    deliverables: [
      "5 bespoke desktop or mobile screens",
      "Typography, color & spacing tokens",
      "Interactive prototype click-through",
      "Developer-ready Figma handoff",
    ],
    pricingModel: "fixed",
    pkr: 7500,
    usd: 75,
    priceLabel: "Launch price",
    turnaround: "4–6 days",
    clientPrep: [
      "List of the 5 priority screens & user goals",
      "Brand guidelines or visual inspiration",
    ],
    recommendedIds: ["custom-web-app", "logo-brand-kit"],
  },
  {
    id: "logo-brand-kit",
    name: "Logo and brand kit",
    category: "branding-uiux",
    shortDesc:
      "Distinctive visual identity system built to look sharp across websites, packaging, and paid social.",
    deliverables: [
      "Primary logo + icon mark & lockups",
      "Curated color palette & typography pairing",
      "Social avatars & launch stationery basics",
      "Vector (SVG/PDF) & PNG export pack",
    ],
    pricingModel: "fixed",
    pkr: 5000,
    usd: 50,
    priceLabel: "Launch price",
    turnaround: "3–5 days",
    clientPrep: [
      "Brand name, tagline & target audience",
      "2–3 style references you admire",
    ],
    recommendedIds: ["business-website", "shopify-store", "social-media-management"],
  },

  // --- 04 Performance Media & Growth ---
  {
    id: "facebook-instagram-ads",
    name: "Facebook and Instagram ads",
    category: "paid-media-growth",
    shortDesc:
      "Meta Ads campaign architecture, Pixel/CAPI tracking, audience testing, and active ROAS optimization.",
    deliverables: [
      "Business Manager, Pixel & CAPI audit",
      "Full-funnel campaign & ad set build",
      "Ad copy & creative testing matrix",
      "Weekly reporting & scaling recommendations",
    ],
    pricingModel: "fixed",
    pkr: 10000,
    usd: 125,
    priceLabel: "Launch price",
    turnaround: "3–5 days setup",
    badge: "High ROAS",
    clientPrep: [
      "Meta Business Manager & ad account access",
      "Approved ad budget & raw creatives/products",
    ],
    recommendedIds: ["tiktok-ads", "email-whatsapp-marketing", "shopify-redesign"],
  },
  {
    id: "tiktok-ads",
    name: "TikTok ads",
    category: "paid-media-growth",
    shortDesc:
      "Thumb-stopping TikTok campaign setup, Events API tracking, spark/creative testing, and bid pacing.",
    deliverables: [
      "TikTok Ads Manager & Pixel setup",
      "Hook-angle creative direction",
      "Testing & retargeting funnel",
      "Weekly performance breakdown",
    ],
    pricingModel: "fixed",
    pkr: 10000,
    usd: 125,
    priceLabel: "Launch price",
    turnaround: "3–5 days setup",
    clientPrep: [
      "TikTok Ads account & short-form video clips",
      "Offer details & landing page URL",
    ],
    recommendedIds: ["facebook-instagram-ads", "dropshipping-store-setup"],
  },
  {
    id: "google-ads",
    name: "Google ads",
    category: "paid-media-growth",
    shortDesc:
      "High-intent Search, Shopping, and Performance Max campaigns engineered to capture buyers at peak intent.",
    deliverables: [
      "Keyword intent & negative list setup",
      "GA4 / conversion tracking verification",
      "Search / Shopping / PMax build",
      "Ongoing bid & query refinement",
    ],
    pricingModel: "fixed",
    pkr: 12500,
    usd: 150,
    priceLabel: "Launch price",
    turnaround: "4–6 days setup",
    clientPrep: [
      "Google Ads & GA4 / GTM access",
      "Target regions, margins & top services/SKUs",
    ],
    recommendedIds: ["seo", "youtube-ads", "business-website"],
  },
  {
    id: "youtube-ads",
    name: "YouTube ads",
    category: "paid-media-growth",
    shortDesc:
      "Video discovery, in-stream, and Shorts advertising structured for brand lift and direct response.",
    deliverables: [
      "Audience & placement segmentation",
      "In-stream / Shorts campaign setup",
      "Hook & retention script recommendations",
      "View-through & conversion tracking",
    ],
    pricingModel: "fixed",
    pkr: 10000,
    usd: 125,
    priceLabel: "Launch price",
    turnaround: "3–5 days setup",
    clientPrep: [
      "YouTube channel / video links",
      "Google Ads access & target geography",
    ],
    recommendedIds: ["google-ads", "facebook-instagram-ads"],
  },
  {
    id: "snapchat-ads",
    name: "Snapchat ads",
    category: "paid-media-growth",
    shortDesc:
      "High-velocity Snapchat ads optimized for GCC/UAE, Pakistan, and youth-led mobile commerce.",
    deliverables: [
      "Snap Pixel & catalog connection",
      "Vertical story ad campaign build",
      "Geo & demographic audience testing",
      "Reporting & creative iteration notes",
    ],
    pricingModel: "fixed",
    pkr: 10000,
    usd: 125,
    priceLabel: "Launch price",
    turnaround: "3–5 days setup",
    clientPrep: [
      "Snapchat Ads Manager access",
      "9:16 vertical creatives & landing URL",
    ],
    recommendedIds: ["tiktok-ads", "shopify-store"],
  },
  {
    id: "linkedin-ads",
    name: "LinkedIn ads",
    category: "paid-media-growth",
    shortDesc:
      "Precision B2B demand generation targeting decision-makers by role, company size, and industry.",
    deliverables: [
      "Insight Tag & conversion tracking",
      "ICP job-title & ABM audience build",
      "Lead Gen Form / website funnel setup",
      "CPL & pipeline quality review",
    ],
    pricingModel: "fixed",
    pkr: 12500,
    usd: 150,
    priceLabel: "Launch price",
    turnaround: "4–6 days setup",
    clientPrep: [
      "LinkedIn Campaign Manager & company page access",
      "B2B offer (audit, demo, case study) & ICP definition",
    ],
    recommendedIds: ["google-ads", "business-website", "seo"],
  },
  {
    id: "social-media-management",
    name: "Social media management",
    category: "paid-media-growth",
    shortDesc:
      "Consistent editorial calendar, post design, captions, hashtag strategy, and publishing cadence.",
    deliverables: [
      "Monthly content calendar",
      "Branded feed & story graphics",
      "Captions, hashtags & scheduling",
      "Monthly engagement & growth summary",
    ],
    pricingModel: "fixed",
    pkr: 10000,
    usd: 100,
    priceLabel: "Launch price",
    turnaround: "Monthly cycle",
    clientPrep: [
      "Account access or scheduling tool invite",
      "Product photos / brand updates each month",
    ],
    recommendedIds: ["logo-brand-kit", "facebook-instagram-ads"],
  },
  {
    id: "seo",
    name: "SEO",
    category: "paid-media-growth",
    shortDesc:
      "Technical, on-page, and search-intent optimization designed to compound organic traffic and leads.",
    deliverables: [
      "Technical crawl & indexing audit",
      "Keyword map & meta optimization",
      "Schema markup & internal linking",
      "Search Console & ranking baseline",
    ],
    pricingModel: "fixed",
    pkr: 10000,
    usd: 125,
    priceLabel: "Launch price",
    turnaround: "7–14 days initial sprint",
    clientPrep: [
      "Google Search Console & site CMS access",
      "Priority services/products & target cities/countries",
    ],
    recommendedIds: ["speed-bug-fixing", "google-ads", "business-website"],
  },
  {
    id: "email-whatsapp-marketing",
    name: "Email and WhatsApp marketing",
    category: "paid-media-growth",
    shortDesc:
      "Automated welcome, abandoned cart, post-purchase, and broadcast flows across email and WhatsApp.",
    deliverables: [
      "Core lifecycle flow setup (welcome/cart/winback)",
      "Branded message copy & templates",
      "Audience segmentation & opt-in forms",
      "Deliverability & attribution setup",
    ],
    pricingModel: "fixed",
    pkr: 6000,
    usd: 75,
    priceLabel: "Launch price",
    turnaround: "4–6 days",
    clientPrep: [
      "ESP (Klaviyo/Mailchimp) & WhatsApp Business info",
      "Discount/offer rules & sending domain DNS",
    ],
    recommendedIds: ["shopify-store", "facebook-instagram-ads"],
  },

  // --- 05 Sourcing, Marketplaces & Retail ---
  {
    id: "china-sourcing",
    name: "China sourcing",
    category: "sourcing-marketplaces",
    shortDesc:
      "Direct factory sourcing, supplier vetting, MOQ negotiation, and inspection coordination from China.",
    deliverables: [
      "Shortlist of vetted factories/suppliers",
      "Price, MOQ & sample negotiation",
      "Quality check coordination notes",
      "Freight forwarder handoff guidance",
    ],
    pricingModel: "commission_min",
    pkr: 2500,
    usd: 25,
    priceLabel: "Launch price",
    pricePrefix: "5% of order, minimum",
    turnaround: "3–7 days sourcing",
    clientPrep: [
      "Product spec sheet, photos & target quantity",
      "Target landed cost & destination country",
    ],
    recommendedIds: [
      "private-white-label-support",
      "dropshipping-store-setup",
      "amazon-ebay-guidance",
    ],
  },
  {
    id: "private-white-label-support",
    name: "Private and white label support",
    category: "sourcing-marketplaces",
    shortDesc:
      "End-to-end launch coordination for custom-branded products, packaging briefs, and supplier specs.",
    deliverables: [
      "Product positioning & packaging brief",
      "MOQ & customization supplier outreach",
      "Sample review checklist",
      "Launch-ready branding alignment",
    ],
    pricingModel: "fixed",
    pkr: 12500,
    usd: 125,
    priceLabel: "Launch price",
    turnaround: "1–2 weeks",
    clientPrep: [
      "Product category & differentiation goal",
      "Brand identity / logo assets",
    ],
    recommendedIds: ["logo-brand-kit", "china-sourcing", "shopify-store"],
  },
  {
    id: "amazon-ebay-guidance",
    name: "Amazon / eBay guidance and listing",
    category: "sourcing-marketplaces",
    shortDesc:
      "Marketplace onboarding guidance, keyword research, and conversion-focused product listing optimization.",
    deliverables: [
      "Seller account & compliance roadmap",
      "Competitor & keyword research",
      "Optimized title, bullets & description",
      "Backend search terms & launch checklist",
    ],
    pricingModel: "fixed",
    pkr: 10000,
    usd: 100,
    priceLabel: "Launch price",
    turnaround: "4–7 days",
    clientPrep: [
      "Product details, dimensions & photos",
      "Target marketplace region (US/UK/UAE)",
    ],
    recommendedIds: ["china-sourcing", "us-llc-filing"],
  },
  {
    id: "qr-menu",
    name: "QR menu",
    category: "sourcing-marketplaces",
    shortDesc:
      "Sleek mobile-first digital menu with instant QR table cards for restaurants, cafes, and lounges.",
    deliverables: [
      "Branded interactive mobile menu page",
      "Categories, pricing & dietary badges",
      "Print-ready QR code designs",
      "Easy price/item update structure",
    ],
    pricingModel: "fixed",
    pkr: 5000,
    usd: 50,
    priceLabel: "Launch price",
    turnaround: "2–4 days",
    clientPrep: [
      "Menu PDF/list with prices & photos (optional)",
      "Restaurant logo & accent color",
    ],
    recommendedIds: ["pos-setup", "logo-brand-kit", "social-media-management"],
  },
  {
    id: "pos-setup",
    name: "POS setup",
    category: "sourcing-marketplaces",
    shortDesc:
      "Point-of-sale configuration for retail or hospitality including catalog, tax rules, receipts, and staff roles.",
    deliverables: [
      "POS workspace & device setup",
      "Menu/inventory categories & tax config",
      "Receipt branding & staff permissions",
      "Quick staff training walkthrough",
    ],
    pricingModel: "fixed",
    pkr: 10000,
    usd: 100,
    priceLabel: "Launch price",
    turnaround: "3–5 days",
    clientPrep: [
      "Hardware/device details (tablet, printer, scanner)",
      "SKU/menu list & tax percentage",
    ],
    recommendedIds: ["qr-menu", "business-integrations"],
  },

  // --- 06 Entity Setup & AI Enablement ---
  {
    id: "us-llc-filing",
    name: "US LLC filing assistance",
    category: "business-ai",
    shortDesc:
      "Guided US LLC formation preparation to unlock global Stripe, banking, Amazon, and client billing readiness.",
    deliverables: [
      "State comparison & filing guidance",
      "Articles prep & registered agent checklist",
      "EIN application guidance",
      "Bank / Stripe readiness roadmap",
    ],
    pricingModel: "plus_gov_fees",
    pkr: 15000,
    usd: 150,
    priceLabel: "Launch price",
    priceSuffix: "+ government fees",
    turnaround: "Guided timeline (varies by state)",
    badge: "Global founders",
    clientPrep: [
      "Passport / legal ID details",
      "Preferred LLC name options & state",
      "Business activity description",
    ],
    recommendedIds: ["payment-gateway-integration", "amazon-ebay-guidance"],
  },
  {
    id: "ntn-pseb-registration",
    name: "NTN, PSEB, company registration help",
    category: "business-ai",
    shortDesc:
      "Step-by-step documentation and filing assistance for Pakistan NTN, PSEB, and company registration.",
    deliverables: [
      "Document checklist & application prep",
      "NTN / FBR & PSEB portal guidance",
      "Business structure filing support",
      "Follow-up status tracking checklist",
    ],
    pricingModel: "plus_gov_fees",
    pkr: 2500,
    usd: null,
    priceLabel: "Launch price",
    priceSuffix: "+ government fees",
    turnaround: "3–10 working days (authority dependent)",
    clientPrep: [
      "CNIC copy & registered phone/email",
      "Company name choices & office address proof",
    ],
    recommendedIds: ["business-website", "payment-gateway-integration"],
  },
  {
    id: "ai-tools-setup",
    name: "AI tools setup and training",
    category: "business-ai",
    shortDesc:
      "Practical AI workflow setup and live team training tailored for content, support, sales, and operations.",
    deliverables: [
      "Tool stack selection for your workflows",
      "Custom prompt templates & SOP library",
      "Workspace & automation setup",
      "Live training session & recording",
    ],
    pricingModel: "fixed",
    pkr: 5000,
    usd: 50,
    priceLabel: "Launch price",
    turnaround: "2–4 days",
    clientPrep: [
      "Top 3–5 repetitive team tasks",
      "Team size & current software stack",
    ],
    recommendedIds: ["business-integrations", "email-whatsapp-marketing"],
  },

  // --- Custom Quote Services (unchanged) ---
  {
    id: "custom-headless-commerce",
    name: "Enterprise headless commerce",
    category: "ecommerce",
    shortDesc:
      "Multi-region headless storefront architecture with custom ERP syncing, multi-currency, and edge caching.",
    deliverables: [
      "Scoped technical architecture & discovery",
      "Headless storefront + CMS/ERP sync",
      "Custom checkout & localization",
    ],
    pricingModel: "custom_quote",
    pkr: null,
    usd: null,
    priceLabel: "Custom quote",
    turnaround: "Scoped on discovery",
    clientPrep: ["Current platform volume, markets & ERP requirements"],
    recommendedIds: ["ui-ux-5-screens", "seo"],
  },
  {
    id: "custom-media-retainer",
    name: "Full-scale media buying retainer",
    category: "paid-media-growth",
    shortDesc:
      "Dedicated multi-channel performance team managing high ad spend, weekly creative sprints, and server-side tracking.",
    deliverables: [
      "Dedicated media buyer & creative strategist",
      "Omnichannel scaling across Meta, Google & TikTok",
      "Custom Looker/live attribution dashboard",
    ],
    pricingModel: "custom_quote",
    pkr: null,
    usd: null,
    priceLabel: "Custom quote",
    turnaround: "Monthly retainer",
    clientPrep: ["Monthly ad spend tier & target ROAS/CPA"],
    recommendedIds: ["email-whatsapp-marketing", "shopify-redesign"],
  },
  {
    id: "custom-ai-automation-system",
    name: "Custom AI agents & automation suite",
    category: "business-ai",
    shortDesc:
      "Production multi-step AI agents, RAG knowledge bases, and internal CRM/support workflow orchestration.",
    deliverables: [
      "Process audit & automation blueprint",
      "Custom API agents & guardrail testing",
      "Monitoring dashboard & team handover",
    ],
    pricingModel: "custom_quote",
    pkr: null,
    usd: null,
    priceLabel: "Custom quote",
    turnaround: "Scoped on discovery",
    clientPrep: ["Workflow map, data sources & security policies"],
    recommendedIds: ["business-integrations", "ai-tools-setup"],
  },
  {
    id: "custom-mobile-app",
    name: "Native / cross-platform mobile app",
    category: "web-apps",
    shortDesc:
      "End-to-end iOS and Android product engineering from interactive prototype through App Store & Play launch.",
    deliverables: [
      "UX flows, mobile UI system & backend",
      "iOS & Android build + push notifications",
      "Store submission & release pipeline",
    ],
    pricingModel: "custom_quote",
    pkr: null,
    usd: null,
    priceLabel: "Custom quote",
    turnaround: "Scoped on discovery",
    clientPrep: ["Core user journey, target platforms & backend needs"],
    recommendedIds: ["ui-ux-5-screens", "payment-gateway-integration"],
  },
  {
    id: "custom-brand-strategy",
    name: "Global brand identity & market entry",
    category: "branding-uiux",
    shortDesc:
      "Comprehensive positioning, visual system, campaign art direction, and launch playbook for UK, UAE, and US entry.",
    deliverables: [
      "Category positioning & messaging architecture",
      "Complete design system & brand book",
      "Launch campaign art direction",
    ],
    pricingModel: "custom_quote",
    pkr: null,
    usd: null,
    priceLabel: "Custom quote",
    turnaround: "Scoped on discovery",
    clientPrep: ["Target launch markets, audience & competitive landscape"],
    recommendedIds: ["business-website", "linkedin-ads"],
  },
];

export const SERVICE_BUNDLES: ServiceBundle[] = [
  {
    id: "startup-launch",
    name: "Business Launch Stack",
    tag: "Fastest start",
    description: "Everything a service business needs to look established and capture leads immediately.",
    serviceIds: [
      "logo-brand-kit",
      "business-website",
      "domain-hosting-setup",
      "seo",
    ],
  },
  {
    id: "shopify-growth",
    name: "E-Commerce Revenue Stack",
    tag: "DTC favorite",
    description: "Conversion-built Shopify storefront paired with products, payments, ads, and retention.",
    serviceIds: [
      "shopify-store",
      "product-listing-50",
      "payment-gateway-integration",
      "facebook-instagram-ads",
      "email-whatsapp-marketing",
    ],
  },
  {
    id: "global-founder",
    name: "Global Seller Starter",
    tag: "UK / US / UAE",
    description: "Entity setup, payment gateway readiness, marketplace guidance, and store foundation.",
    serviceIds: [
      "us-llc-filing",
      "payment-gateway-integration",
      "amazon-ebay-guidance",
      "shopify-store",
    ],
  },
];

export function getServiceById(id: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

export function formatServicePrice(
  service: ServiceItem,
  currency: CurrencyView = "BOTH"
): string {
  if (service.pricingModel === "custom_quote") {
    return "Custom quote";
  }

  const pkrText =
    service.pkr !== null ? `${formatNumber(service.pkr)}` : null;
  const usdText =
    service.usd !== null ? `${formatNumber(service.usd)}` : null;

  let core = "";
  if (currency === "PKR") {
    core = pkrText ? `PKR ${pkrText}` : usdText ? `USD ${usdText}` : "Custom quote";
  } else if (currency === "USD") {
    core = usdText
      ? `USD ${usdText}`
      : pkrText
        ? `PKR ${pkrText}`
        : "Custom quote";
  } else {
    if (pkrText && usdText) {
      core = `PKR ${pkrText} / USD ${usdText}`;
    } else if (pkrText) {
      core = `PKR ${pkrText}`;
    } else if (usdText) {
      core = `USD ${usdText}`;
    } else {
      core = "Custom quote";
    }
  }

  const prefix = service.pricePrefix ? `${service.pricePrefix} ` : "";
  const suffix = service.priceSuffix ? ` ${service.priceSuffix}` : "";
  return `${prefix}${core}${suffix}`.trim();
}

export interface CartTotals {
  oneTimePkr: number;
  oneTimeUsd: number;
  hasPkrOnlyItems: boolean;
  monthlyPkr: number;
  monthlyUsd: number;
  customQuoteCount: number;
  variableFeeNotes: string[];
  totalItems: number;
}

export function calculateCartTotals(
  items: { serviceId: string; quantity: number }[]
): CartTotals {
  let oneTimePkr = 0;
  let oneTimeUsd = 0;
  let hasPkrOnlyItems = false;
  let monthlyPkr = 0;
  let monthlyUsd = 0;
  let customQuoteCount = 0;
  let totalItems = 0;
  const variableFeeNotes: string[] = [];

  for (const entry of items) {
    const svc = getServiceById(entry.serviceId);
    if (!svc) continue;
    totalItems += entry.quantity;

    if (svc.pricingModel === "custom_quote") {
      customQuoteCount += entry.quantity;
      continue;
    }

    if (svc.pricingModel === "monthly") {
      if (svc.pkr !== null) monthlyPkr += svc.pkr * entry.quantity;
      if (svc.usd !== null) monthlyUsd += svc.usd * entry.quantity;
      continue;
    }

    if (svc.pkr !== null) oneTimePkr += svc.pkr * entry.quantity;
    if (svc.usd !== null) {
      oneTimeUsd += svc.usd * entry.quantity;
    } else if (svc.pkr !== null) {
      hasPkrOnlyItems = true;
    }

    if (svc.pricingModel === "plus_actual_cost") {
      variableFeeNotes.push(`${svc.name}: + actual domain/hosting cost`);
    } else if (svc.pricingModel === "plus_gov_fees") {
      variableFeeNotes.push(`${svc.name}: + government fees`);
    } else if (svc.pricingModel === "commission_min") {
      variableFeeNotes.push(
        `${svc.name}: 5% of order (minimum applied above)`
      );
    }
  }

  return {
    oneTimePkr,
    oneTimeUsd,
    hasPkrOnlyItems,
    monthlyPkr,
    monthlyUsd,
    customQuoteCount,
    variableFeeNotes,
    totalItems,
  };
}

export function formatCartSummaryText(
  items: { serviceId: string; quantity: number }[],
  currency: CurrencyView,
  client?: {
    name?: string;
    email?: string;
    phone?: string;
    company?: string;
    market?: string;
    stage?: string;
    timeline?: string;
    budget?: string;
    notes?: string;
  }
): string {
  const lines: string[] = ["Web World Studio — Project Quote & Brief", ""];

  if (client?.name || client?.company) {
    lines.push(
      `Client: ${client.name || "—"}${client.company ? ` (${client.company})` : ""}`
    );
  }
  if (client?.email) lines.push(`Email: ${client.email}`);
  if (client?.phone) lines.push(`Phone/WhatsApp: ${client.phone}`);
  if (client?.market) lines.push(`Target Market: ${client.market}`);
  if (client?.stage) lines.push(`Stage: ${client.stage}`);
  if (client?.timeline) lines.push(`Timeline: ${client.timeline}`);
  if (client?.budget) lines.push(`Budget Range: ${client.budget}`);

  lines.push("", "Selected Services:");
  if (items.length === 0) {
    lines.push("- General inquiry / custom consultation");
  } else {
    for (const item of items) {
      const svc = getServiceById(item.serviceId);
      if (!svc) continue;
      const qtyLabel = item.quantity > 1 ? ` ×${item.quantity}` : "";
      lines.push(
        `- ${svc.name}${qtyLabel} — ${svc.priceLabel}: ${formatServicePrice(svc, currency)}`
      );
    }
  }

  const totals = calculateCartTotals(items);
  lines.push("");
  if (totals.oneTimePkr > 0 || totals.oneTimeUsd > 0) {
    lines.push(
      `One-time Launch subtotal: PKR ${formatNumber(totals.oneTimePkr)}${totals.oneTimeUsd > 0 ? ` / USD ${formatNumber(totals.oneTimeUsd)}${totals.hasPkrOnlyItems ? " (+ PKR-only item)" : ""}` : ""}`
    );
  }
  if (totals.monthlyPkr > 0 || totals.monthlyUsd > 0) {
    lines.push(
      `Monthly recurring: PKR ${formatNumber(totals.monthlyPkr)} / USD ${formatNumber(totals.monthlyUsd)} / month`
    );
  }
  if (totals.customQuoteCount > 0) {
    lines.push(`Custom quote items: ${totals.customQuoteCount}`);
  }
  for (const note of totals.variableFeeNotes) {
    lines.push(`Note: ${note}`);
  }
  if (client?.notes?.trim()) {
    lines.push("", "Queries & Project Notes:", client.notes.trim());
  }

  return lines.join("\n");
}
