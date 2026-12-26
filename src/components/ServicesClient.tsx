"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Compass,
  Copy,
  Layers,
  Loader2,
  Mail,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import { CONTACT_CONFIG } from "@/config/contact";
import {
  SERVICE_BUNDLES,
  SERVICE_CATEGORIES,
  SERVICES,
  formatCartSummaryText,
  formatNumber,
  formatServicePrice,
  getServiceById,
} from "@/data/services";
import { trackEvent } from "@/lib/analytics";
import { submitAgencyForm } from "@/lib/web3forms";
import type {
  CurrencyView,
  ServiceCategoryId,
  ServiceItem,
} from "@/types/studio";

export function ServicesClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const rawCategoryParam = searchParams.get("category");
  const selectedCategory: ServiceCategoryId | "all" =
    rawCategoryParam &&
    SERVICE_CATEGORIES.some((c) => c.id === (rawCategoryParam as ServiceCategoryId))
      ? (rawCategoryParam as ServiceCategoryId)
      : "all";

  const setSelectedCategory = (next: ServiceCategoryId | "all") => {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") {
      params.delete("category");
    } else {
      params.set("category", next);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const {
    items,
    currency,
    setCurrency,
    addItem,
    addMany,
    decrementItem,
    removeItem,
    clearCart,
    getQuantity,
    hasItem,
    totals,
    openDrawer,
    hydrated,
  } = useCart();

  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  // Quote & Guidance Client Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [market, setMarket] = useState("Pakistan");
  const [stage, setStage] = useState("Launching soon");
  const [timeline, setTimeline] = useState("2–4 weeks");
  const [budget, setBudget] = useState("Flexible / Match Launch Prices");
  const [notes, setNotes] = useState("");
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [copied, setCopied] = useState(false);

  // Filtering services
  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((svc) => {
      const catMatch =
        selectedCategory === "all" || svc.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        svc.name.toLowerCase().includes(q) ||
        svc.shortDesc.toLowerCase().includes(q) ||
        svc.deliverables.some((d) => d.toLowerCase().includes(q)) ||
        svc.priceLabel.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const groupedCategories = useMemo(() => {
    return SERVICE_CATEGORIES.map((cat) => ({
      category: cat,
      services: filteredServices.filter((s) => s.category === cat.id),
    })).filter((g) => g.services.length > 0);
  }, [filteredServices]);

  // Dynamic Work Guidance Engine derived from cart + client info
  const guidance = useMemo(() => {
    const selectedServices = items
      .map((entry) => getServiceById(entry.serviceId))
      .filter((s): s is ServiceItem => Boolean(s));

    // Recommended companion services not yet in cart
    const recCounts = new Map<string, number>();
    for (const svc of selectedServices) {
      for (const recId of svc.recommendedIds) {
        if (!hasItem(recId)) {
          recCounts.set(recId, (recCounts.get(recId) ?? 0) + 1);
        }
      }
    }

    // Smart defaults based on market / stage if cart is empty
    if (selectedServices.length === 0) {
      const fallback =
        market === "United States" || market === "United Kingdom" || market === "UAE / GCC"
          ? ["business-website", "shopify-store", "us-llc-filing", "facebook-instagram-ads"]
          : ["business-website", "shopify-store", "logo-brand-kit", "ntn-pseb-registration"];
      fallback.forEach((id) => recCounts.set(id, 1));
    }

    const recommendedServices = Array.from(recCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([id]) => getServiceById(id))
      .filter((s): s is ServiceItem => Boolean(s));

    // Deduplicated client prep checklist
    const prepSet = new Set<string>();
    for (const svc of selectedServices) {
      for (const item of svc.clientPrep) {
        prepSet.add(item);
      }
    }
    if (prepSet.size === 0) {
      prepSet.add("Short summary of your business, offer & target audience");
      prepSet.add("Preferred launch market & payment method requirements");
      prepSet.add("Any existing domain, social handle, or brand assets");
    }

    // Market & stage tailored roadmap steps
    const steps: string[] = [];
    if (stage === "Idea stage") {
      steps.push(
        "Start with identity (Logo & brand kit) and core foundation (website or store) before investing in paid traffic."
      );
    } else if (stage === "Established / Scaling") {
      steps.push(
        "Begin with a quick speed/tracking audit so every paid ad click lands on a sub-second, CAPI-verified funnel."
      );
    } else {
      steps.push(
        "Lock your launch-ready storefront or website plus payment gateway first, then switch on targeted ads in week 2."
      );
    }

    if (market === "Pakistan") {
      steps.push(
        "For local scaling, combine WhatsApp Business follow-up with COD confirmation and consider NTN/PSEB registration for compliance."
      );
    } else if (market === "UAE / GCC") {
      steps.push(
        "GCC buyers convert strongly on mobile Snapchat, Instagram & TikTok creatives paired with instant WhatsApp inquiry flows."
      );
    } else if (market === "United States" || market === "United Kingdom") {
      steps.push(
        "International markets reward fast checkout trust (Stripe/PayPal), crisp legal pages, and clear shipping/return timelines."
      );
    } else {
      steps.push(
        "For multi-market launches, separate landing messaging and payment rails by region to protect conversion rate."
      );
    }

    const hasAds = selectedServices.some(
      (s) => s.category === "paid-media-growth"
    );
    const hasEntity = selectedServices.some(
      (s) => s.id === "us-llc-filing" || s.id === "ntn-pseb-registration"
    );

    if (hasAds) {
      steps.push(
        "Ad spend goes directly to your ad accounts — our listed Launch price covers strategy, pixel/CAPI tracking, and campaign setup."
      );
    }
    if (hasEntity) {
      steps.push(
        "Government filing fees are billed strictly at official authority rates and kept separate from our studio assistance fee."
      );
    }
    if (!hasAds && selectedServices.length > 0) {
      steps.push(
        "Once your build goes live, add SEO or a single paid acquisition channel (Meta, TikTok, or Google) to start generating signal."
      );
    }

    return {
      recommendedServices,
      prepChecklist: Array.from(prepSet).slice(0, 8),
      roadmapNotes: steps,
    };
  }, [items, market, stage, hasItem]);

  const summaryText = useMemo(
    () =>
      formatCartSummaryText(items, currency, {
        name,
        email,
        phone,
        company,
        market,
        stage,
        timeline,
        budget,
        notes,
      }),
    [
      items,
      currency,
      name,
      email,
      phone,
      company,
      market,
      stage,
      timeline,
      budget,
      notes,
    ]
  );

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored
    }
  }

  async function handleSubmitQuote(e: FormEvent) {
    e.preventDefault();
    setSubmitState("submitting");
    setSubmitMessage("");
    trackEvent.generateLead("services-quote-builder");

    const res = await submitAgencyForm({
      subject: `Service Scope & Guidance Inquiry — ${name}${company ? ` (${company})` : ""}`,
      name,
      email,
      message: summaryText,
      honeypot,
      extraFields: {
        source: "services-quote-builder",
        phone,
        company,
        market,
        stage,
        timeline,
        budget,
      },
    });

    if (!res.ok) {
      setSubmitState("error");
      setSubmitMessage(res.message);
      return;
    }

    setSubmitState("success");
    setSubmitMessage(res.message);
  }

  const currencyOptions: { value: CurrencyView; label: string }[] = [
    { value: "BOTH", label: "PKR / USD" },
    { value: "PKR", label: "PKR only" },
    { value: "USD", label: "USD only" },
  ];

  const mailtoHref = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
    `Project Quote — ${company || name || "Web World Studio Inquiry"}`
  )}&body=${encodeURIComponent(summaryText)}`;

  return (
    <div className="bg-[#0A0908] min-h-screen">
      {/* Page Hero */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 hairline-b">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <p className="micro-label text-[#EAE8E4]">
                Services &amp; Launch Prices
              </p>
              <h1
                className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.95] text-white"
                style={{ fontSize: "clamp(2.8rem, 6.5vw, 5.8rem)" }}
              >
                Click. Build.
                <br />
                Launch your stack.
              </h1>
              <p className="text-base sm:text-lg text-[#EAE8E4] leading-relaxed max-w-2xl">
                Transparent <strong className="text-white">Launch price</strong>{" "}
                rates in PKR / USD. Add any fixed service or Custom quote scope
                to your cart, then finish at the Quote &amp; Work Guidance
                builder below.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#9E988F]">
                Price format
              </span>
              <div className="inline-flex rounded-full border border-white/15 bg-[#141311] p-1">
                {currencyOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setCurrency(opt.value)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      currency === opt.value
                        ? "bg-white text-black"
                        : "text-[#9E988F] hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <a
                href="#quote-builder"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#EAE8E4] hover:text-white transition-colors"
              >
                <span>Jump to Quote &amp; Guidance</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Starter Bundles */}
          <div className="pt-8 hairline-t grid grid-cols-1 md:grid-cols-3 gap-4">
            {SERVICE_BUNDLES.map((bundle) => {
              const allAdded =
                hydrated && bundle.serviceIds.every((id) => hasItem(id));
              return (
                <div
                  key={bundle.id}
                  className="rounded-lg border border-white/10 bg-[#141311] p-5 flex flex-col justify-between gap-4 hover:border-white/25 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#EAE8E4]">
                        {bundle.tag}
                      </span>
                      <span className="text-[11px] text-[#9E988F]">
                        {bundle.serviceIds.length} services
                      </span>
                    </div>
                    <h2 className="font-display font-bold text-lg text-white">
                      {bundle.name}
                    </h2>
                    <p className="text-xs text-[#9E988F] leading-relaxed">
                      {bundle.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addMany(bundle.serviceIds);
                      openDrawer();
                    }}
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      allAdded
                        ? "border border-white bg-white/10 text-white"
                        : "bg-white/10 hover:bg-[#EAE8E4] hover:text-[#191715] text-white"
                    }`}
                  >
                    {allAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Stack Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <Layers className="w-3.5 h-3.5" />
                        <span>Add Entire Stack</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-20 z-30 bg-[#0A0908]/95 backdrop-blur-md hairline-b py-4">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-white text-black"
                  : "border border-white/15 bg-[#141311] text-[#EAE8E4] hover:border-white/35"
              }`}
            >
              All ({SERVICES.length})
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-white text-black"
                    : "border border-white/15 bg-[#141311] text-[#EAE8E4] hover:border-white/35"
                }`}
              >
                {cat.index} {cat.title.split(" & ")[0]}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#9E988F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services..."
              aria-label="Search services"
              className="w-full rounded-full border border-white/15 bg-[#141311] pl-10 pr-4 py-2 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Full Categorized Service Catalog */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-20">
        {groupedCategories.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <p className="text-lg font-medium text-white">
              No services match &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="rounded-full border border-white/20 px-5 py-2 text-xs uppercase tracking-[0.12em] text-white hover:border-white cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          groupedCategories.map(({ category, services }) => (
            <div key={category.id} id={category.id} className="space-y-8 scroll-mt-36">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 hairline-b">
                <div className="space-y-2">
                  <span className="font-mono text-xs tracking-[0.16em] text-[#EAE8E4]">
                    {category.index} / CATEGORY
                  </span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                    {category.title}
                  </h2>
                </div>
                <p className="text-sm text-[#9E988F] max-w-md">
                  {category.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {services.map((svc) => {
                  const qty = hydrated ? getQuantity(svc.id) : 0;
                  const isExpanded = expandedCardId === svc.id;
                  const isCustom = svc.pricingModel === "custom_quote";

                  return (
                    <article
                      key={svc.id}
                      className={`rounded-lg border p-6 flex flex-col justify-between gap-5 transition-all ${
                        qty > 0
                          ? "border-white/40 bg-[#191715]"
                          : "border-white/10 bg-[#141311] hover:border-white/25"
                      }`}
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] font-mono uppercase tracking-[0.14em] ${
                              isCustom ? "text-amber-300" : "text-[#EAE8E4]"
                            }`}
                          >
                            {svc.priceLabel}
                          </span>
                          {svc.badge && (
                            <span className="rounded-full border border-white/15 bg-[#0A0908] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.1em] text-[#EAE8E4]">
                              {svc.badge}
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="font-display font-bold text-xl text-white leading-snug">
                            {svc.name}
                          </h3>
                          <p className="text-sm text-[#9E988F] mt-2 leading-relaxed">
                            {svc.shortDesc}
                          </p>
                        </div>

                        {/* Deliverables toggle */}
                        <div>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCardId(isExpanded ? null : svc.id)
                            }
                            className="inline-flex items-center gap-1.5 text-xs text-[#EAE8E4] hover:text-white transition-colors cursor-pointer"
                          >
                            <span>
                              {isExpanded ? "Hide deliverables" : "What's included"}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>

                          {isExpanded && (
                            <ul className="mt-3 space-y-1.5 text-xs text-[#EAE8E4] border-t border-white/10 pt-3">
                              {svc.deliverables.map((d) => (
                                <li key={d} className="flex items-start gap-2">
                                  <span className="w-1 h-1 rounded-full bg-[#EAE8E4] mt-1.5 shrink-0" />
                                  <span>{d}</span>
                                </li>
                              ))}
                              <li className="text-[11px] text-[#9E988F] pt-1">
                                Typical turnaround: {svc.turnaround}
                              </li>
                            </ul>
                          )}
                        </div>
                      </div>

                      <div className="pt-5 hairline-t flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-[0.14em] text-[#9E988F]">
                            {svc.priceLabel}
                          </p>
                          <p className="font-mono font-semibold text-sm text-white mt-0.5 leading-snug">
                            {formatServicePrice(svc, currency)}
                          </p>
                        </div>

                        {qty > 0 ? (
                          <div className="shrink-0 inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#191715] p-1">
                            <button
                              type="button"
                              onClick={() => decrementItem(svc.id)}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#191715] transition-colors cursor-pointer"
                              aria-label={`Remove one ${svc.name}`}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-mono font-semibold text-white">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => addItem(svc.id)}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#191715] transition-colors cursor-pointer"
                              aria-label={`Add one more ${svc.name}`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addItem(svc.id)}
                            className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white hover:text-[#191715] px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>{isCustom ? "Add to quote" : "Add to cart"}</span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))
        )}

        {/* Footnote on government fees & pass-through costs */}
        <div className="rounded-lg border border-white/10 bg-[#141311] p-6 text-xs sm:text-sm text-[#9E988F] leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p>
            <strong className="text-white">Transparent fee policy:</strong>{" "}
            Government fees (US LLC filing assistance; NTN, PSEB, company
            registration help), actual domain/hosting costs, ad platform spend,
            and China sourcing order commission (5%, minimum PKR 2,500 / USD 25)
            are kept strictly separate from fixed studio fees.
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#EAE8E4] shrink-0">
            Format: PKR / USD
          </span>
        </div>
      </section>

      {/* ================================================================
          END-OF-PAGE QUOTE BUILDER + CLIENT INFO + WORK GUIDANCE ENGINE
      ================================================================= */}
      <section
        id="quote-builder"
        className="bg-[#141311] hairline-t py-24 sm:py-32 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="micro-label text-[#EAE8E4]">
                Interactive Quote &amp; Work Guidance
              </p>
              <h2
                className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03]"
                style={{ fontSize: "clamp(2.2rem, 4.8vw, 4rem)" }}
              >
                Your scope, client brief
                <br />
                &amp; tailored roadmap.
              </h2>
            </div>
            <p className="text-sm text-[#9E988F] max-w-md leading-relaxed">
              Review your selected services, link companion add-ons, get a
              live preparation checklist based on your market and stage, and send
              one complete quote request.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: Cart Review + Smart Work Guidance */}
            <div className="lg:col-span-6 space-y-6">
              {/* Selected Services Box */}
              <div className="rounded-lg border border-white/10 bg-[#191715] p-6 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <ShoppingCart className="w-4 h-4 text-[#EAE8E4]" />
                    <h3 className="font-display font-bold text-lg text-white">
                      Selected Services ({hydrated ? totals.totalItems : 0})
                    </h3>
                  </div>
                  {hydrated && items.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs text-[#9E988F] hover:text-red-400 transition-colors cursor-pointer"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {!hydrated || items.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-white/15 bg-[#0A0908]/60 p-6 text-center space-y-3">
                    <p className="text-sm text-white font-medium">
                      Your quote cart is currently empty
                    </p>
                    <p className="text-xs text-[#9E988F]">
                      Click &ldquo;+ Add to cart&rdquo; on any service above, or
                      pick a quick recommendation below to build your estimate.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {items.map((entry) => {
                      const svc = getServiceById(entry.serviceId);
                      if (!svc) return null;
                      return (
                        <div
                          key={svc.id}
                          className="rounded-xl border border-white/10 bg-[#0A0908]/70 p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {svc.name}
                            </p>
                            <p className="text-xs font-mono text-[#9E988F] mt-0.5">
                              {svc.priceLabel}: {formatServicePrice(svc, currency)}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <div className="inline-flex items-center rounded-full border border-white/15 bg-[#191715] p-0.5">
                              <button
                                type="button"
                                onClick={() => decrementItem(svc.id)}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-white/75 hover:text-white cursor-pointer"
                                aria-label={`Decrease ${svc.name}`}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-mono text-white">
                                {entry.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => addItem(svc.id)}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-white/75 hover:text-white cursor-pointer"
                                aria-label={`Increase ${svc.name}`}
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(svc.id)}
                              className="p-1.5 text-[#9E988F] hover:text-red-400 transition-colors cursor-pointer"
                              aria-label={`Remove ${svc.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Transparent Total Summary */}
                {hydrated && items.length > 0 && (
                  <div className="pt-4 hairline-t space-y-2 text-sm">
                    {(totals.oneTimePkr > 0 || totals.oneTimeUsd > 0) && (
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-[#9E988F]">
                          One-time Launch subtotal
                        </span>
                        <span className="font-mono font-semibold text-white text-right">
                          {currency === "USD" && totals.oneTimeUsd > 0
                            ? `USD ${formatNumber(totals.oneTimeUsd)}${totals.hasPkrOnlyItems ? " + PKR-only" : ""}`
                            : currency === "PKR"
                              ? `PKR ${formatNumber(totals.oneTimePkr)}`
                              : `PKR ${formatNumber(totals.oneTimePkr)}${totals.oneTimeUsd > 0 ? ` / USD ${formatNumber(totals.oneTimeUsd)}${totals.hasPkrOnlyItems ? "*" : ""}` : ""}`}
                        </span>
                      </div>
                    )}
                    {(totals.monthlyPkr > 0 || totals.monthlyUsd > 0) && (
                      <div className="flex items-baseline justify-between gap-4 text-xs">
                        <span className="text-[#9E988F]">Monthly recurring</span>
                        <span className="font-mono text-[#EAE8E4]">
                          PKR {formatNumber(totals.monthlyPkr)} / USD{" "}
                          {formatNumber(totals.monthlyUsd)} / mo
                        </span>
                      </div>
                    )}
                    {totals.customQuoteCount > 0 && (
                      <div className="flex items-baseline justify-between gap-4 text-xs">
                        <span className="text-[#9E988F]">
                          Custom quote services
                        </span>
                        <span className="text-amber-300 font-medium">
                          {totals.customQuoteCount} scoped after review
                        </span>
                      </div>
                    )}
                    {totals.variableFeeNotes.length > 0 && (
                      <div className="pt-2 space-y-1">
                        {totals.variableFeeNotes.map((n) => (
                          <p key={n} className="text-[11px] text-[#9E988F]">
                            • {n}
                          </p>
                        ))}
                      </div>
                    )}
                    {totals.hasPkrOnlyItems && (
                      <p className="text-[11px] text-[#9E988F]">
                        * Includes PKR-only registration fee (NTN, PSEB, company
                        registration help: PKR 2,500 + government fees).
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Recommended Add-Ons */}
              {guidance.recommendedServices.length > 0 && (
                <div className="rounded-lg border border-white/10 bg-[#191715] p-6 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#EAE8E4]" />
                    <h3 className="font-display font-bold text-base text-white">
                      Recommended to Link With Your Scope
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {guidance.recommendedServices.map((rec) => (
                      <button
                        key={rec.id}
                        type="button"
                        onClick={() => addItem(rec.id)}
                        className="text-left rounded-xl border border-white/10 bg-[#0A0908]/70 hover:border-white p-3.5 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-medium text-white group-hover:text-[#EAE8E4] transition-colors">
                            {rec.name}
                          </span>
                          <Plus className="w-3.5 h-3.5 text-white/60 group-hover:text-[#EAE8E4] shrink-0" />
                        </div>
                        <p className="text-[11px] font-mono text-[#9E988F] mt-1">
                          {formatServicePrice(rec, currency)}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Live Client Work Guidance */}
              <div className="rounded-lg border border-white/25 bg-[#191715] p-6 space-y-6">
                <div className="flex items-center gap-2.5">
                  <Compass className="w-4 h-4 text-[#EAE8E4]" />
                  <div>
                    <h3 className="font-display font-bold text-base text-white">
                      Work Guidance for {market} • {stage}
                    </h3>
                    <p className="text-xs text-[#9E988F]">
                      Updates automatically as you add services or change client
                      info
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="micro-label text-white">Recommended Flow</p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#EAE8E4] leading-relaxed">
                    {guidance.roadmapNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EAE8E4] mt-2 shrink-0" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 hairline-t space-y-2.5">
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className="w-3.5 h-3.5 text-[#EAE8E4]" />
                    <p className="micro-label text-white">
                      What to Prepare Before Kickoff
                    </p>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#EAE8E4]">
                    {guidance.prepChecklist.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#EAE8E4] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Client Info & Queries Form */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <form
                onSubmit={handleSubmitQuote}
                className="rounded-lg border border-white/10 bg-[#191715] p-6 sm:p-8 space-y-6"
              >
                <div className="space-y-1.5">
                  <p className="micro-label text-[#EAE8E4]">
                    Client Info &amp; Queries
                  </p>
                  <h3 className="font-display font-bold text-2xl text-white">
                    Send your quote &amp; get started
                  </h3>
                  <p className="text-xs text-[#9E988F]">
                    Share your details and questions. Your selected cart items
                    are attached automatically.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="q-name"
                      className="text-xs font-medium text-[#EAE8E4]"
                    >
                      Full name *
                    </label>
                    <input
                      id="q-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/15 bg-[#0A0908]/75 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="q-email"
                      className="text-xs font-medium text-[#EAE8E4]"
                    >
                      Email address *
                    </label>
                    <input
                      id="q-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@brand.com"
                      className="w-full rounded-xl border border-white/15 bg-[#0A0908]/75 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="q-phone"
                      className="text-xs font-medium text-[#EAE8E4]"
                    >
                      WhatsApp / Phone
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 / +44 / +971..."
                      className="w-full rounded-xl border border-white/15 bg-[#0A0908]/75 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="q-company"
                      className="text-xs font-medium text-[#EAE8E4]"
                    >
                      Brand / Company
                    </label>
                    <input
                      id="q-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your business name"
                      className="w-full rounded-xl border border-white/15 bg-[#0A0908]/75 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="q-market"
                      className="text-xs font-medium text-[#EAE8E4]"
                    >
                      Target market
                    </label>
                    <select
                      id="q-market"
                      value={market}
                      onChange={(e) => setMarket(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0A0908]/95 px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
                    >
                      <option value="Pakistan">Pakistan</option>
                      <option value="UAE / GCC">UAE / GCC</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United States">United States</option>
                      <option value="Global / Multi-market">
                        Global / Multi-market
                      </option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="q-stage"
                      className="text-xs font-medium text-[#EAE8E4]"
                    >
                      Business stage
                    </label>
                    <select
                      id="q-stage"
                      value={stage}
                      onChange={(e) => setStage(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0A0908]/95 px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
                    >
                      <option value="Idea stage">Idea stage</option>
                      <option value="Launching soon">Launching soon</option>
                      <option value="Live & growing">Live &amp; growing</option>
                      <option value="Established / Scaling">
                        Established / Scaling
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="q-timeline"
                      className="text-xs font-medium text-[#EAE8E4]"
                    >
                      Desired timeline
                    </label>
                    <select
                      id="q-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0A0908]/95 px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
                    >
                      <option value="ASAP (1–7 days)">ASAP (1–7 days)</option>
                      <option value="2–4 weeks">2–4 weeks</option>
                      <option value="1–2 months">1–2 months</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="q-budget"
                      className="text-xs font-medium text-[#EAE8E4]"
                    >
                      Budget preference
                    </label>
                    <select
                      id="q-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0A0908]/95 px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
                    >
                      <option value="Flexible / Match Launch Prices">
                        Match Launch Prices
                      </option>
                      <option value="Under PKR 25k / $250">
                        Under PKR 25k / $250
                      </option>
                      <option value="PKR 25k–75k / $250–$750">
                        PKR 25k–75k / $250–$750
                      </option>
                      <option value="PKR 75k+ / $750+">
                        PKR 75k+ / $750+
                      </option>
                      <option value="Custom Enterprise Scope">
                        Custom Enterprise Scope
                      </option>
                    </select>
                  </div>
                </div>

                <input
                  type="checkbox"
                  tabIndex={-1}
                  autoComplete="off"
                  checked={honeypot !== ""}
                  onChange={(e) => setHoneypot(e.target.checked ? "bot" : "")}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="space-y-1.5">
                  <label
                    htmlFor="q-notes"
                    className="text-xs font-medium text-[#EAE8E4]"
                  >
                    Queries, goals, or links (domain, store, social)
                  </label>
                  <textarea
                    id="q-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ask anything about deliverables, government fees, custom features, or share links to your existing site/social accounts..."
                    className="w-full rounded-xl border border-white/15 bg-[#0A0908]/75 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white hover:text-[#191715] px-6 py-4 text-sm font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {submitState === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Brief...</span>
                    </>
                  ) : (
                    <>
                      <span>Request Quote &amp; Guidance</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {submitState === "success" && (
                  <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 flex items-start gap-3 text-xs text-emerald-200 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{submitMessage}</span>
                  </div>
                )}
                {submitState === "error" && (
                  <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-4 text-xs text-red-200">
                    {submitMessage}
                  </div>
                )}

                {/* Instant Share / Checkout Links */}
                <div className="pt-4 hairline-t space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#9E988F]">
                    Or proceed directly
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#0A0908]/70 hover:border-white/35 px-3 py-2.5 text-xs font-medium text-white transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#0A0908]/70 hover:border-white px-3 py-2.5 text-xs font-medium text-white transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#EAE8E4]" />
                      <span>Email Brief</span>
                    </a>
                    <Link
                      href="/cart"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#0A0908]/70 hover:border-white px-3 py-2.5 text-xs font-medium text-white transition-colors"
                    >
                      <ShoppingCart className="w-3.5 h-3.5 text-[#EAE8E4]" />
                      <span>Go to /cart</span>
                    </Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Bottom Quick-Cart Bar when user has items (positioned left so FloatingWhatsApp never collides) */}
      {hydrated && totals.totalItems > 0 && (
        <div className="fixed bottom-6 left-3 right-20 max-w-[calc(100vw-6rem)] sm:left-8 sm:right-auto sm:max-w-xl z-30 pointer-events-none">
          <div className="pointer-events-auto w-full sm:w-auto sm:min-w-[420px] rounded-full border border-white/20 bg-[#0A0908]/95 backdrop-blur-xl shadow-2xl px-3.5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                {totals.totalItems}{" "}
                {totals.totalItems === 1 ? "service" : "services"} in cart
              </p>
              <p className="text-[11px] font-mono text-[#EAE8E4] truncate">
                {totals.oneTimePkr > 0 || totals.oneTimeUsd > 0
                  ? currency === "USD" && totals.oneTimeUsd > 0
                    ? `USD ${formatNumber(totals.oneTimeUsd)}`
                    : currency === "PKR"
                      ? `PKR ${formatNumber(totals.oneTimePkr)}`
                      : `PKR ${formatNumber(totals.oneTimePkr)}${totals.oneTimeUsd > 0 ? ` / USD ${formatNumber(totals.oneTimeUsd)}` : ""}`
                  : `${totals.customQuoteCount} custom quote`}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={openDrawer}
                className="hidden sm:inline-flex rounded-full border border-white/20 hover:border-white/40 px-3.5 py-2 text-xs font-medium text-white transition-colors cursor-pointer"
              >
                Quick Review
              </button>
              <Link
                href="/cart"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white hover:text-[#191715] px-4 py-2 text-xs font-semibold transition-colors"
              >
                <span>Cart &amp; Order</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
