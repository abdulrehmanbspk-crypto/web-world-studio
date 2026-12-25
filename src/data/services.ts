export type ServiceCategory = "retainer" | "fixed" | "custom";

export type ServiceIconKey =
  | "megaphone"
  | "layout"
  | "palette"
  | "code"
  | "trending"
  | "mail"
  | "globe";

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDefinition {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  categoryLabel: string;
  priceDisplay: string;
  billingNote: string;
  tagline: string;
  summary: string;
  overview: string;
  idealFor: string;
  idealForBullets: string[];
  timeline: string;
  deliverables: string[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFaq[];
  accentGradient: string;
  icon: ServiceIconKey;
  mediaSlotLabel: string;
  mediaSlotHint: string;
  relatedSlugs: string[];
}

export interface ServiceFilterOption {
  id: "all" | ServiceCategory;
  label: string;
  hash: string;
}

export const SERVICE_FILTERS: ServiceFilterOption[] = [
  { id: "all", label: "All Services", hash: "" },
  { id: "fixed", label: "Fixed Projects", hash: "#fixed" },
  { id: "retainer", label: "Monthly Retainers", hash: "#retainers" },
  { id: "custom", label: "Custom Scopes", hash: "#custom" },
];

export const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  fixed: "Fixed Project",
  retainer: "Monthly Retainer",
  custom: "Custom Scope",
};

export const SERVICES_DATA: ServiceDefinition[] = [
  {
    slug: "meta-ads-management",
    code: "01",
    title: "Meta Ads Management",
    shortTitle: "Meta Ads",
    category: "retainer",
    categoryLabel: "Monthly Retainer",
    priceDisplay: "$400–$500",
    billingNote: "Monthly retainer",
    tagline:
      "Full-funnel Facebook and Instagram paid acquisition engineered for UK and UAE conversion economics.",
    summary:
      "Full-funnel Facebook & Instagram ad campaigns tailored for UK and UAE audiences—campaign architecture, audience testing, creative briefs, pixel/CAPI verification, weekly optimization, and performance reporting.",
    overview:
      "Most Meta accounts burn budget because creative angles, audience structure, and event tracking operate out of sync. We manage your paid social funnel end-to-end—verifying server-side CAPI signals, structuring disciplined testing matrices, drafting creative briefs, and reallocating spend weekly toward profitable ad sets.",
    idealFor:
      "E-commerce brands and high-intent service businesses spending consistently on Facebook and Instagram across the UK or UAE.",
    idealForBullets: [
      "Storefronts seeking consistent prospecting and retargeting ROAS",
      "Brands entering UK or UAE audiences needing structured testing",
      "Teams missing clean Pixel and Conversions API attribution",
      "Founders who want direct weekly optimization from a specialist buyer",
    ],
    timeline: "Launch in 7–10 days · Ongoing monthly cycle",
    deliverables: [
      "Full-funnel Meta campaign architecture (prospecting & retargeting)",
      "Meta Pixel & Conversions API (CAPI) event verification",
      "Structured audience segmentation for UK & UAE markets",
      "Creative testing briefs covering hooks, angles & formats",
      "Weekly bid, budget pacing & fatigue optimization",
      "Placement, demographic & funnel drop-off diagnostics",
      "UTM taxonomy alignment with analytics dashboards",
      "Concise weekly performance & next-step reporting",
    ],
    processSteps: [
      {
        step: "01",
        title: "Account & Tracking Audit",
        description:
          "Audit historical campaigns, attribution integrity, Pixel/CAPI deduplication, and unit-economics targets before spending another pound or dirham.",
      },
      {
        step: "02",
        title: "Campaign & Creative Architecture",
        description:
          "Build clean campaign consolidation, audience test lanes, and creative briefs mapped directly to buyer objections and offer hierarchy.",
      },
      {
        step: "03",
        title: "Launch & Signal Calibration",
        description:
          "Deploy live campaigns with controlled pacing, monitor early CTR/CPA signals, and eliminate wasted impressions quickly.",
      },
      {
        step: "04",
        title: "Weekly Optimization & Scaling",
        description:
          "Cut underperforming ad sets, iterate winning creative formats, and scale budgets systematically while guarding blended profitability.",
      },
    ],
    faqs: [
      {
        question: "Is ad spend included in the $400–$500 monthly retainer?",
        answer:
          "No. The monthly retainer covers strategy, campaign setup, tracking verification, optimization, and reporting. Your media spend is billed directly by Meta on your own ad account.",
      },
      {
        question: "Do you produce ad creatives or provide creative direction?",
        answer:
          "This retainer includes structured creative briefs, hook matrices, and iteration notes so your designer or UGC creator produces ads built for conversion. Optional creative design can be scoped separately via the proposal form.",
      },
      {
        question: "How soon can campaigns go live after kickoff?",
        answer:
          "Once ad account access, Pixel/CAPI checks, and approved creative assets are in place, structured campaigns typically launch within 7 to 10 business days.",
      },
    ],
    accentGradient:
      "radial-gradient(ellipse 70% 60% at 80% 18%, rgba(37, 99, 235, 0.36), transparent 64%), radial-gradient(ellipse 50% 45% at 15% 88%, rgba(249, 115, 22, 0.22), transparent 64%), linear-gradient(135deg, #0A0D14 0%, #111827 55%, #1E3A8A 100%)",
    icon: "megaphone",
    mediaSlotLabel: "Real Media Slot — Meta Ads Campaign Snapshot",
    mediaSlotHint:
      "Reserved for an authentic Ads Manager overview, UK/UAE audience map, or creative testing board.",
    relatedSlugs: [
      "landing-page-optimization",
      "media-buying",
      "email-marketing",
    ],
  },
  {
    slug: "landing-page-optimization",
    code: "02",
    title: "Landing Page Optimization",
    shortTitle: "Landing Pages",
    category: "fixed",
    categoryLabel: "Fixed Project",
    priceDisplay: "$90–$150",
    billingNote: "Per project",
    tagline:
      "Conversion-rate improvements, speed tuning, and friction removal built specifically for paid ad traffic.",
    summary:
      "Conversion-rate improvements, mobile responsiveness, speed optimization, visual hierarchy, stronger hero/CTA placement, and friction removal for paid ad traffic.",
    overview:
      "Every wasted click from Meta or search ads compounds acquisition cost. We dissect your existing landing page line by line—tightening above-the-fold clarity, elevating CTA prominence, removing mobile layout friction, improving load speed, and restructuring trust blocks so cold traffic turns into inquiries or checkouts.",
    idealFor:
      "Advertisers and founders sending paid traffic to a product, offer, or lead-generation page that under-converts.",
    idealForBullets: [
      "Paid ad destinations with high bounce rates on mobile",
      "Service pages lacking crisp above-the-fold positioning",
      "Storefront product pages slowed down by bloated scripts",
      "Teams wanting rapid CRO gains without a full site rebuild",
    ],
    timeline: "3–5 business days",
    deliverables: [
      "Above-the-fold headline, subcopy & hero hierarchy refinement",
      "Primary & sticky CTA placement optimization",
      "Mobile-first responsive spacing and thumb-zone adjustments",
      "Page speed, image sizing & asset loading cleanup",
      "Trust block, social proof & objection-handling restructuring",
      "Form friction audit and input clarity improvements",
      "Scroll-depth & button-click analytics event tagging",
      "Pre- and post-optimization QA across major viewports",
    ],
    processSteps: [
      {
        step: "01",
        title: "Conversion Teardown",
        description:
          "Identify where paid visitors hesitate or exit across desktop and mobile viewports—from message mismatch to slow hero rendering.",
      },
      {
        step: "02",
        title: "Hierarchy & Copy Tightening",
        description:
          "Re-sequence hero statements, proof blocks, and calls-to-action to match the intent of incoming campaign clicks.",
      },
      {
        step: "03",
        title: "Implementation & Speed Pass",
        description:
          "Apply responsive layout fixes, compress heavy media, streamline forms, and verify clean tracking events.",
      },
      {
        step: "04",
        title: "Multi-Device QA & Handoff",
        description:
          "Validate rendering, load behavior, and CTA conversion paths on mobile, tablet, and desktop before traffic ramps up.",
      },
    ],
    faqs: [
      {
        question: "Do you redesign my entire website under this fixed scope?",
        answer:
          "No. This $90–$150 scope focuses deeply on optimizing one high-priority landing page so paid traffic converts better right away. Multi-page redesigns are quoted under UI/UX Design or Custom Coding.",
      },
      {
        question: "Which platforms can you optimize?",
        answer:
          "We work cleanly across custom Next.js/React pages, Shopify storefronts, Webflow, WordPress, and static HTML/CSS landing pages.",
      },
      {
        question: "How do I know if the page is ready for paid traffic afterward?",
        answer:
          "Every delivery includes a concise checklist documenting what changed, mobile speed verification, and confirmation that primary CTA events fire cleanly.",
      },
    ],
    accentGradient:
      "radial-gradient(ellipse 68% 58% at 78% 20%, rgba(249, 115, 22, 0.28), transparent 62%), radial-gradient(ellipse 52% 48% at 18% 85%, rgba(30, 58, 138, 0.45), transparent 65%), linear-gradient(135deg, #0A0D14 0%, #172554 62%, #0F172A 100%)",
    icon: "layout",
    mediaSlotLabel: "Real Media Slot — Before & After Landing Page Frame",
    mediaSlotHint:
      "Reserved for real desktop/mobile conversion teardown screenshots or speed audit captures.",
    relatedSlugs: ["meta-ads-management", "ui-ux-design", "custom-coding"],
  },
  {
    slug: "ui-ux-design",
    code: "03",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    category: "fixed",
    categoryLabel: "Fixed Project",
    priceDisplay: "$99–$250",
    billingNote: "Per project",
    tagline:
      "Structured Figma user flows, high-contrast interfaces, and developer-ready component systems.",
    summary:
      "User flows, wireframes, responsive high-fidelity Figma interfaces, reusable component systems, and developer-ready handoff specs.",
    overview:
      "Enterprise-grade interfaces earn trust before a prospect reads a single testimonial. We translate your commercial offer into clear user flows, crisp wireframes, responsive desktop and mobile Figma screens, and documented UI tokens so developers can build accurately with zero guesswork.",
    idealFor:
      "Founders, SaaS builders, and e-commerce teams launching a new digital experience or modernizing outdated layouts.",
    idealForBullets: [
      "New product or agency sites needing credible editorial polish",
      "SaaS dashboards requiring intuitive navigation and state clarity",
      "Storefronts upgrading desktop and mobile shopping journeys",
      "Engineering teams seeking clean Figma handoff specs",
    ],
    timeline: "5–10 business days",
    deliverables: [
      "Information architecture & core user-flow mapping",
      "Low-fidelity wireframes for layout & content alignment",
      "High-fidelity responsive Figma screens (desktop & mobile)",
      "Reusable component library (buttons, cards, forms, nav)",
      "Typography scale, spacing grid & WCAG AA contrast tokens",
      "Interactive clickable prototype for stakeholder review",
      "Hover, active, empty & validation state documentation",
      "Developer-ready Figma inspect specs & SVG asset export",
    ],
    processSteps: [
      {
        step: "01",
        title: "UX Goals & Flow Mapping",
        description:
          "Define target audience journeys, primary conversion actions, and page-by-page structural goals before opening high-fidelity styling.",
      },
      {
        step: "02",
        title: "Wireframing & Hierarchy",
        description:
          "Lock in section rhythm, content density, and mobile stacking order with fast structural review.",
      },
      {
        step: "03",
        title: "High-Fidelity Figma System",
        description:
          "Craft polished visual interfaces backed by reusable styles, accessible contrast pairs, and consistent radii/borders.",
      },
      {
        step: "04",
        title: "Prototype & Dev Handoff",
        description:
          "Deliver an organized Figma workspace with clear spacing specs, interactive links, and export-ready assets.",
      },
    ],
    faqs: [
      {
        question: "Does the $99–$250 range include coding the final site?",
        answer:
          "No—UI/UX Design delivers complete Figma files, reusable components, and handoff specs. You can pair it directly with our Custom Coding service ($150–$300) for production buildout.",
      },
      {
        question: "How many revision rounds are included?",
        answer:
          "Fixed UI/UX scopes include structured review checkpoints at both the wireframe and high-fidelity stages so directional feedback is captured early with no surprises.",
      },
      {
        question: "Can you match our existing brand colors and fonts?",
        answer:
          "Yes. We build directly on your existing brand guidelines when available, or establish a disciplined neutral-and-accent token palette tailored to your market.",
      },
    ],
    accentGradient:
      "radial-gradient(ellipse 66% 58% at 84% 24%, rgba(6, 182, 212, 0.30), transparent 62%), radial-gradient(ellipse 50% 48% at 15% 82%, rgba(37, 99, 235, 0.38), transparent 64%), linear-gradient(135deg, #0A0D14 0%, #0F172A 50%, #1E3A8A 100%)",
    icon: "palette",
    mediaSlotLabel: "Real Media Slot — Figma Interface & Token System",
    mediaSlotHint:
      "Reserved for real desktop/mobile UI frames, component library grids, or prototype captures.",
    relatedSlugs: [
      "landing-page-optimization",
      "custom-coding",
      "meta-ads-management",
    ],
  },
  {
    slug: "custom-coding",
    code: "04",
    title: "Custom Coding",
    shortTitle: "Custom Coding",
    category: "fixed",
    categoryLabel: "Fixed Project",
    priceDisplay: "$150–$300",
    billingNote: "Per project",
    tagline:
      "Clean, bespoke frontend and backend engineering without fragile template bloat.",
    summary:
      "Clean bespoke frontend/backend development, custom features, responsive builds, performance fixes, and third-party API integrations.",
    overview:
      "Off-the-shelf themes and stacked plugins eventually slow page loads, break checkout flows, or block custom features. We write clean, maintainable TypeScript, React/Next.js, Shopify Liquid, and backend integration code engineered for Core Web Vitals, accessibility, and reliable production deployments.",
    idealFor:
      "Businesses needing bespoke interactive features, custom frontend builds, technical bug fixes, or clean API integrations.",
    idealForBullets: [
      "Teams converting approved Figma designs into production code",
      "Brands replacing slow, plugin-heavy site sections",
      "Startups needing custom forms, webhooks, or API connections",
      "Storefronts requiring targeted technical fixes without downtime",
    ],
    timeline: "5–14 business days",
    deliverables: [
      "Bespoke frontend/backend feature development",
      "Responsive React, Next.js, TypeScript, or Shopify builds",
      "Third-party REST API, webhook & form integrations",
      "Core Web Vitals, bundle & asset loading optimization",
      "Semantic HTML, keyboard navigation & accessibility checks",
      "Cross-browser and mobile viewport verification",
      "Clean, version-controlled repository-ready delivery",
      "Deployment guidance & brief technical handoff notes",
    ],
    processSteps: [
      {
        step: "01",
        title: "Technical Scoping",
        description:
          "Review your repository, hosting stack, API requirements, and exact edge cases to lock a realistic fixed milestone plan.",
      },
      {
        step: "02",
        title: "Clean Implementation",
        description:
          "Engineer modular, strongly typed code adhering strictly to existing framework conventions and security hygiene.",
      },
      {
        step: "03",
        title: "QA & Performance Pass",
        description:
          "Test responsive breakpoints, interactive error states, build output, and page-speed metrics prior to launch.",
      },
      {
        step: "04",
        title: "Production Handoff",
        description:
          "Deliver clean commits or pull requests accompanied by concise deployment and maintenance notes.",
      },
    ],
    faqs: [
      {
        question: "What determines whether a coding project is $150 or $300?",
        answer:
          "Single-section builds, targeted bug fixes, or straightforward integrations fall near $150. Multi-section responsive builds, custom backend logic, or multi-API workflows sit toward $300. Larger multi-page apps are quoted custom via /quote.",
      },
      {
        question: "Do we keep full ownership of the code?",
        answer:
          "Yes. Every line of custom code delivered is clean, documented, and handed over completely to your repository or storefront.",
      },
      {
        question: "Can you work directly inside our existing codebase?",
        answer:
          "Yes. We integrate smoothly into existing Next.js, React, Shopify, or Node repositories using clean branch and review workflows.",
      },
    ],
    accentGradient:
      "radial-gradient(ellipse 68% 55% at 74% 16%, rgba(37, 99, 235, 0.42), transparent 64%), radial-gradient(ellipse 48% 44% at 22% 86%, rgba(15, 23, 42, 0.9), transparent 60%), linear-gradient(135deg, #0A0D14 0%, #1E3A8A 70%, #0B1120 100%)",
    icon: "code",
    mediaSlotLabel: "Real Media Slot — Production Build & Code Preview",
    mediaSlotHint:
      "Reserved for real application screenshots, Lighthouse scores, or architecture captures.",
    relatedSlugs: [
      "ui-ux-design",
      "landing-page-optimization",
      "payment-gateways-seller-accounts",
    ],
  },
  {
    slug: "media-buying",
    code: "05",
    title: "Media Buying (Performance, CRO & Analytics)",
    shortTitle: "Media Buying & CRO",
    category: "custom",
    categoryLabel: "Custom Scope",
    priceDisplay: "Custom pricing",
    billingNote: "Scoped to ad spend & goals",
    tagline:
      "Cross-channel acquisition leadership pairing disciplined ad buying, CRO sprints, and clean attribution.",
    summary:
      "Cross-channel paid acquisition strategy, conversion rate optimization (CRO), event tracking/analytics dashboards, attribution auditing, and scale-up testing roadmaps.",
    overview:
      "Scaling past initial traction requires looking beyond a single ad platform. We connect cross-channel media buying with server-side analytics hygiene and systematic landing-page experimentation—giving leadership clear visibility into blended acquisition cost, funnel conversion velocity, and where the next profitable pound or dirham should go.",
    idealFor:
      "Growing brands allocating meaningful ad budgets across multiple channels that need unified performance, CRO, and analytics ownership.",
    idealForBullets: [
      "Businesses scaling spend across Meta alongside search or social",
      "Teams struggling with conflicting platform vs. analytics numbers",
      "Founders seeking structured A/B testing rather than guesswork",
      "UK & UAE operators wanting executive unit-economics reporting",
    ],
    timeline: "2-week audit & roadmap · Ongoing cadence",
    deliverables: [
      "Cross-channel paid acquisition strategy & channel allocation",
      "GA4, Google Tag Manager & server-side tracking audit",
      "Unified attribution & KPI reporting dashboard setup",
      "Prioritized CRO hypothesis backlog & test roadmap",
      "Funnel bottleneck & cohort drop-off analysis",
      "Creative testing framework aligned to CPA/MER targets",
      "Budget scaling guardrails & incrementality reviews",
      "Executive performance summaries & strategic sprint calls",
    ],
    processSteps: [
      {
        step: "01",
        title: "Attribution & Funnel Audit",
        description:
          "Reconcile ad platform data against analytics and backend revenue so decisions rest on trustworthy numbers.",
      },
      {
        step: "02",
        title: "CRO & Channel Roadmap",
        description:
          "Rank high-leverage landing page experiments and channel expansions by projected impact versus effort.",
      },
      {
        step: "03",
        title: "Synchronized Execution",
        description:
          "Deploy coordinated media tests alongside site conversion updates in disciplined sprint cycles.",
      },
      {
        step: "04",
        title: "Scale & Profitability Governance",
        description:
          "Review CAC, payback periods, and MER continuously to scale winning pockets safely.",
      },
    ],
    faqs: [
      {
        question: "Why is Media Buying priced as a custom scope?",
        answer:
          "Every brand operates at a different ad spend tier, channel mix, and tracking complexity. We tailor the scope after reviewing your monthly budget, markets, and analytics setup via /quote.",
      },
      {
        question: "How is this different from Meta Ads Management?",
        answer:
          "Meta Ads Management ($400–$500/mo) focuses specifically on running and optimizing your Facebook and Instagram ad account. Media Buying adds cross-channel strategy, deeper CRO testing roadmaps, and end-to-end analytics architecture.",
      },
      {
        question: "Do you handle analytics setup if our tracking is currently messy?",
        answer:
          "Yes. Cleaning up GA4, Tag Manager, UTM governance, and conversion event deduplication is built into step one of every engagement.",
      },
    ],
    accentGradient:
      "radial-gradient(ellipse 72% 60% at 22% 20%, rgba(30, 58, 138, 0.42), transparent 64%), radial-gradient(ellipse 52% 46% at 86% 80%, rgba(249, 115, 22, 0.24), transparent 62%), linear-gradient(135deg, #0A0D14 0%, #0F172A 55%, #172554 100%)",
    icon: "trending",
    mediaSlotLabel: "Real Media Slot — Attribution & CRO Roadmap Board",
    mediaSlotHint:
      "Reserved for anonymized analytics dashboard views, cohort charts, or test matrices.",
    relatedSlugs: [
      "meta-ads-management",
      "landing-page-optimization",
      "email-marketing",
    ],
  },
  {
    slug: "email-marketing",
    code: "06",
    title: "Email Marketing (Setup & Management)",
    shortTitle: "Email Marketing",
    category: "custom",
    categoryLabel: "Custom Scope",
    priceDisplay: "Custom pricing",
    billingNote: "Setup & ongoing retainer",
    tagline:
      "Authenticated deliverability, automated lifecycle flows, and retention campaigns that lift LTV.",
    summary:
      "Platform setup, domain authentication (SPF/DKIM/DMARC), automated lifecycle flows (welcome, abandoned cart, post-purchase, win-back), list segmentation, campaign design, and deliverability monitoring.",
    overview:
      "Relying solely on paid traffic caps profitability as CPMs climb. We build clean, high-deliverability email infrastructure—authenticating your sending domain, automating revenue-critical lifecycle flows, segmenting engaged subscribers, and running structured campaign calendars that turn one-time buyers into repeat customers.",
    idealFor:
      "E-commerce stores and digital businesses looking to monetize existing traffic and subscribers without raising ad spend.",
    idealForBullets: [
      "Stores missing welcome, cart abandonment, or post-purchase flows",
      "Senders seeing low open rates or spam-folder placement",
      "Brands launching recurring newsletters or seasonal promotions",
      "UK & UAE teams seeking clean consent and list-hygiene practices",
    ],
    timeline: "10–14 days for setup · Optional monthly retainer",
    deliverables: [
      "ESP onboarding, list migration & integration setup",
      "Domain authentication (SPF, DKIM, DMARC & dedicated sending setup)",
      "Welcome, abandoned cart, browse, post-purchase & win-back flows",
      "Behavioral & engagement-based audience segmentation",
      "Responsive branded email templates & copy architecture",
      "Signup popup & lead-capture incentive alignment",
      "Campaign calendar planning & A/B subject-line testing",
      "Deliverability, bounce & inbox-placement monitoring",
    ],
    processSteps: [
      {
        step: "01",
        title: "Deliverability & ESP Audit",
        description:
          "Inspect DNS authentication records (SPF/DKIM/DMARC), list health, opt-in sources, and current flow gaps.",
      },
      {
        step: "02",
        title: "Lifecycle Flow Architecture",
        description:
          "Build core automated triggers—welcome, cart recovery, post-purchase, and win-back—with clean branching and timing.",
      },
      {
        step: "03",
        title: "Segmentation & Campaign Engine",
        description:
          "Establish engagement tiers and launch branded editorial or promotional sends that protect sender reputation.",
      },
      {
        step: "04",
        title: "Retention Optimization",
        description:
          "Monitor open, click, unsubscribe, and attributed revenue trends to refine cadence and subject testing.",
      },
    ],
    faqs: [
      {
        question: "Can we hire you for one-time flow setup only?",
        answer:
          "Yes. You can scope a one-time setup covering authentication and core automated flows, or add ongoing monthly campaign management and deliverability monitoring.",
      },
      {
        question: "Do you handle SPF, DKIM, and DMARC authentication?",
        answer:
          "Yes. Proper sending-domain authentication is mandatory in our setup process so campaigns stay healthy and reach primary inboxes.",
      },
      {
        question: "How is custom email pricing determined?",
        answer:
          "Quotes depend on your list size, number of automated flows, target monthly campaign volume, and whether you need setup-only or ongoing management.",
      },
    ],
    accentGradient:
      "radial-gradient(ellipse 68% 58% at 78% 22%, rgba(37, 99, 235, 0.34), transparent 64%), radial-gradient(ellipse 46% 44% at 22% 84%, rgba(6, 182, 212, 0.22), transparent 64%), linear-gradient(135deg, #0A0D14 0%, #172554 58%, #0A0D14 100%)",
    icon: "mail",
    mediaSlotLabel: "Real Media Slot — Lifecycle Flow & Template System",
    mediaSlotHint:
      "Reserved for real automation sequence maps, template previews, or deliverability snapshots.",
    relatedSlugs: [
      "meta-ads-management",
      "media-buying",
      "landing-page-optimization",
    ],
  },
  {
    slug: "payment-gateways-seller-accounts",
    code: "07",
    title: "International Payment Gateways & Seller Accounts",
    shortTitle: "Global Payments",
    category: "custom",
    categoryLabel: "Custom Scope",
    priceDisplay: "$100–$1,200",
    billingNote: "Quoted by complexity",
    tagline:
      "Guided onboarding, compliance-ready checklists, and technical setup for Stripe, eBay, Amazon, and global rails.",
    summary:
      "Guided onboarding, compliance-ready documentation checklists, and technical setup for Stripe, eBay, Amazon, and international merchant/seller accounts.",
    overview:
      "Cross-border growth stalls quickly when payment gateways or marketplace accounts trigger avoidable compliance reviews or checkout errors. We guide founders through structured documentation readiness, configure multi-currency Stripe and storefront integrations, and assist with Amazon, eBay, and international merchant onboarding workflows.",
    idealFor:
      "International founders expanding into UK, UAE, US, or European checkout rails and marketplace channels.",
    idealForBullets: [
      "E-commerce operators setting up Stripe for multi-currency payments",
      "Sellers preparing compliant Amazon or eBay account onboarding",
      "Brands resolving checkout webhook, currency, or policy-page gaps",
      "Cross-border businesses needing structured documentation checklists",
    ],
    timeline: "3–21 days (varies by platform verification)",
    deliverables: [
      "Guided onboarding workflow for Stripe, Amazon, eBay & merchant accounts",
      "Compliance-ready policy & business documentation checklist",
      "Technical gateway API, checkout & webhook integration",
      "Multi-currency routing & settlement alignment checks",
      "Storefront legal/trust requirement verification (policies & disclosures)",
      "Test-mode to live transaction verification & QA",
      "Common rejection-trigger & risk-review readiness audit",
      "Operational handoff documentation for your finance/ops team",
    ],
    processSteps: [
      {
        step: "01",
        title: "Corridor & Rail Assessment",
        description:
          "Map your business entity, target buyer markets (UK, UAE, or global), product category, and required gateways or marketplaces.",
      },
      {
        step: "02",
        title: "Documentation & Compliance Prep",
        description:
          "Prepare structured checklists covering entity docs, website compliance policies, and payout details before submission.",
      },
      {
        step: "03",
        title: "Technical Setup & Integration",
        description:
          "Configure checkout flows, webhooks, multi-currency rules, and marketplace store connections cleanly.",
      },
      {
        step: "04",
        title: "Live Verification & Handoff",
        description:
          "Validate sandbox and live transaction behavior, confirm payout readiness, and document operational workflows.",
      },
    ],
    faqs: [
      {
        question: "Why does pricing range from $100 to $1,200?",
        answer:
          "A straightforward single gateway integration or checklist audit starts near $100. Full multi-rail setups combining Stripe technical integration with Amazon or eBay seller onboarding and cross-border compliance prep scale toward $1,200.",
      },
      {
        question: "Can you guarantee third-party platform approval?",
        answer:
          "No ethical partner can guarantee decisions made independently by Stripe, Amazon, or eBay. We ensure your documentation, website compliance pages, and technical setup are properly prepared before review.",
      },
      {
        question: "Do you store our banking credentials or sensitive documents?",
        answer:
          "Never. We provide structured checklists and guided configuration sessions so sensitive verification steps remain strictly inside your own verified accounts.",
      },
    ],
    accentGradient:
      "radial-gradient(ellipse 70% 58% at 80% 24%, rgba(249, 115, 22, 0.25), transparent 62%), radial-gradient(ellipse 55% 48% at 16% 84%, rgba(30, 58, 138, 0.48), transparent 64%), linear-gradient(135deg, #0A0D14 0%, #111827 52%, #1E3A8A 100%)",
    icon: "globe",
    mediaSlotLabel: "Real Media Slot — Global Payment Architecture Diagram",
    mediaSlotHint:
      "Reserved for anonymized multi-currency Stripe, Amazon, or eBay rail diagrams.",
    relatedSlugs: ["custom-coding", "meta-ads-management", "media-buying"],
  },
];

export const ENGAGEMENT_STEPS = [
  {
    step: "01",
    title: "Discovery & Scope",
    description:
      "Submit your project brief via our intake form. We review your storefront, ad account, or payment corridor and return a transparent fixed or custom roadmap—no drawn-out sales loops.",
  },
  {
    step: "02",
    title: "Build & Launch",
    description:
      "Your dedicated team executes directly across design, engineering, tracking, campaigns, or onboarding with clear sprint checkpoints and clean handoff standards.",
  },
  {
    step: "03",
    title: "Optimize & Scale",
    description:
      "Monitor live performance signals, tighten conversion bottlenecks, and expand winning campaigns or infrastructure across UK, UAE, and global markets.",
  },
] as const;

export const GLOBAL_SERVICE_FAQS: ServiceFaq[] = [
  {
    question: "How does Web Word Studio price its services?",
    answer:
      "Every fixed and retainer range is published transparently on this page—from $90–$150 for Landing Page Optimization and $400–$500/month for Meta Ads Management to $100–$1,200 for International Payment Gateways. Complex cross-channel Media Buying and Email Marketing scopes are quoted custom after reviewing your goals.",
  },
  {
    question: "Do you specialize in specific geographic markets?",
    answer:
      "Yes. Our primary focus is brands operating in or scaling into the United Kingdom and the United Arab Emirates, along with cross-border founders selling internationally through Stripe, Amazon, and eBay.",
  },
  {
    question: "What are typical delivery timelines?",
    answer:
      "Landing Page Optimization typically ships in 3–5 business days, UI/UX Design in 5–10 business days, Custom Coding in 5–14 business days, and Meta Ads campaigns launch within 7–10 business days once access and assets are ready. Payment setups vary based on platform verification windows.",
  },
  {
    question: "How are revisions and feedback handled?",
    answer:
      "Every project includes structured review checkpoints aligned to scope—such as wireframe and high-fidelity reviews for UI/UX or multi-device QA passes for engineering—so changes are captured cleanly without stalling launch.",
  },
  {
    question: "How do I start a project or request a quote?",
    answer:
      "We do not publish public email addresses or phone numbers to keep inquiries organized and spam-free. Submit your brief directly through our Proposal Intake page (/quote)—choosing any service pre-fills the dropdown automatically—and our team prepares a structured scope response.",
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}

export function getRelatedServices(
  service: ServiceDefinition,
): ServiceDefinition[] {
  return service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceDefinition => Boolean(item));
}
