"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  Search,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import { CONTACT_CONFIG } from "@/config/contact";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  calculateCartTotals,
  formatNumber,
  formatServicePrice,
  getServiceById,
} from "@/data/services";
import { trackEvent } from "@/lib/analytics";
import { submitAgencyForm } from "@/lib/web3forms";
import type { ServiceCategoryId, ServiceItem } from "@/types/studio";

export function QuotePageClient() {
  const { currency } = useCart();

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<
    ServiceCategoryId | "all"
  >("all");
  const [search, setSearch] = useState("");

  // Client project brief
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [market, setMarket] = useState("Pakistan");
  const [timeline, setTimeline] = useState("2–4 weeks");
  const [budget, setBudget] = useState("Match Launch Prices");
  const [details, setDetails] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filteredServices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SERVICES.filter((svc) => {
      if (categoryFilter !== "all" && svc.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        svc.name.toLowerCase().includes(q) ||
        svc.shortDesc.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, search]);

  const totals = useMemo(
    () =>
      calculateCartTotals(
        selectedIds.map((id) => ({ serviceId: id, quantity: 1 }))
      ),
    [selectedIds]
  );

  const selectedObjects = useMemo(
    () =>
      selectedIds
        .map((id) => getServiceById(id))
        .filter((s): s is ServiceItem => Boolean(s)),
    [selectedIds]
  );

  const prepChecklist = useMemo(() => {
    const set = new Set<string>();
    for (const s of selectedObjects) {
      for (const p of s.clientPrep) set.add(p);
    }
    return Array.from(set).slice(0, 6);
  }, [selectedObjects]);

  async function handleSubmitQuote(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    trackEvent.generateLead("dedicated-quote-page");

    const lines = [
      "Web World Studio — Custom Quote Request (/quote)",
      "",
      `Client: ${name}${company ? ` (${company})` : ""}`,
      `Email: ${email}`,
      `Phone: ${phone || "—"}`,
      `Market: ${market}`,
      `Timeline: ${timeline}`,
      `Budget: ${budget}`,
      "",
      "Selected Products & Services:",
      ...(selectedObjects.length > 0
        ? selectedObjects.map(
            (s) => `- ${s.name} (${s.priceLabel}: ${formatServicePrice(s, currency)})`
          )
        : ["- Custom multi-service consultation"]),
      "",
      "Project Details:",
      details || "—",
    ].join("\n");

    const res = await submitAgencyForm({
      subject: `Custom Quote Request — ${name}${company ? ` (${company})` : ""}`,
      name,
      email,
      message: lines,
      honeypot,
      extraFields: {
        source: "dedicated-quote-page",
        phone,
        company,
        market,
        timeline,
        budget,
        selected_count: String(selectedObjects.length),
      },
    });

    if (!res.ok) {
      setStatus("error");
      setFeedback(res.message);
      return;
    }

    setStatus("success");
    setFeedback(res.message);
  }

  return (
    <div className="bg-black min-h-screen pt-32 sm:pt-40 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 hairline-b">
          <div className="space-y-3 max-w-3xl">
            <p className="micro-label text-[#60A5FA]">Get a Custom Quote</p>
            <h1
              className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.95] text-white"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5.2rem)" }}
            >
              Build a custom
              <br />
              agency proposal.
            </h1>
            <p className="text-sm sm:text-base text-[#D1D1D6] leading-relaxed">
              Select as many products and services as your roadmap requires,
              share your project details, and receive a combined custom proposal
              directly from our team. Looking to purchase fixed items right away?{" "}
              <Link
                href="/cart"
                className="text-[#60A5FA] hover:text-white underline underline-offset-4"
              >
                Go to Shopping Cart (/cart) →
              </Link>
            </p>
          </div>
          <div className="text-left lg:text-right text-xs text-[#8E8E93]">
            <p className="text-white font-medium">
              {selectedIds.length} of {SERVICES.length} services selected
            </p>
            <p className="mt-0.5">{CONTACT_CONFIG.payments.milestonePolicy}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: All Products & Services Selector */}
          <div className="lg:col-span-7 space-y-6">
            {/* Search & Category Pills */}
            <div className="space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-[#8E8E93] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter all 36 products & services..."
                  aria-label="Filter products and services"
                  className="w-full rounded-full border border-white/15 bg-[#0B0B0D] pl-11 pr-4 py-3 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-[#3B82F6]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setCategoryFilter("all")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                    categoryFilter === "all"
                      ? "bg-white text-black"
                      : "border border-white/15 bg-[#0B0B0D] text-[#D1D1D6] hover:border-white/35"
                  }`}
                >
                  All ({SERVICES.length})
                </button>
                {SERVICE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                      categoryFilter === cat.id
                        ? "bg-white text-black"
                        : "border border-white/15 bg-[#0B0B0D] text-[#D1D1D6] hover:border-white/35"
                    }`}
                  >
                    {cat.index} {cat.title.split(" & ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Multi-select grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filteredServices.map((svc) => {
                const checked = selectedIds.includes(svc.id);
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => toggleItem(svc.id)}
                    aria-pressed={checked}
                    className={`text-left rounded-2xl border p-4 sm:p-5 flex items-start justify-between gap-3 transition-all cursor-pointer ${
                      checked
                        ? "border-[#3B82F6] bg-[#3B82F6]/[0.09]"
                        : "border-white/10 bg-[#0B0B0D] hover:border-white/25"
                    }`}
                  >
                    <div className="space-y-1.5 min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#60A5FA]">
                        {svc.priceLabel}
                      </span>
                      <h2 className="font-display font-bold text-base text-white">
                        {svc.name}
                      </h2>
                      <p className="text-xs font-mono text-[#D1D1D6]">
                        {formatServicePrice(svc, currency)}
                      </p>
                      <p className="text-xs text-[#8E8E93] line-clamp-2 pt-0.5">
                        {svc.shortDesc}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 w-6 h-6 rounded-full border flex items-center justify-center mt-0.5 transition-colors ${
                        checked
                          ? "border-[#3B82F6] bg-[#3B82F6] text-white"
                          : "border-white/25 text-transparent"
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Quote Request Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            {selectedObjects.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="micro-label text-[#60A5FA]">
                    Selected Estimate ({selectedObjects.length})
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    className="text-xs text-[#8E8E93] hover:text-white cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
                {(totals.oneTimePkr > 0 || totals.oneTimeUsd > 0) && (
                  <p className="text-sm font-mono font-semibold text-white">
                    Baseline: PKR {formatNumber(totals.oneTimePkr)}
                    {totals.oneTimeUsd > 0
                      ? ` / USD ${formatNumber(totals.oneTimeUsd)}`
                      : ""}
                  </p>
                )}
                {prepChecklist.length > 0 && (
                  <div className="pt-3 hairline-t space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-white">
                      <ClipboardCheck className="w-3.5 h-3.5 text-[#60A5FA]" />
                      <span>Helpful prep notes for this scope:</span>
                    </div>
                    <ul className="text-xs text-[#8E8E93] space-y-1">
                      {prepChecklist.map((p) => (
                        <li key={p}>• {p}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <form
              onSubmit={handleSubmitQuote}
              className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1">
                <p className="micro-label text-[#60A5FA]">Project Details</p>
                <h2 className="font-display font-bold text-2xl text-white">
                  Request your custom quote
                </h2>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="qt-name"
                    className="text-xs font-medium text-[#D1D1D6]"
                  >
                    Full name *
                  </label>
                  <input
                    id="qt-name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="qt-email"
                    className="text-xs font-medium text-[#D1D1D6]"
                  >
                    Email address *
                  </label>
                  <input
                    id="qt-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="qt-phone"
                    className="text-xs font-medium text-[#D1D1D6]"
                  >
                    WhatsApp / Phone
                  </label>
                  <input
                    id="qt-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 / +971 / +44..."
                    className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="qt-company"
                    className="text-xs font-medium text-[#D1D1D6]"
                  >
                    Brand / Company
                  </label>
                  <input
                    id="qt-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company name"
                    className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="qt-market"
                    className="text-xs font-medium text-[#D1D1D6]"
                  >
                    Market
                  </label>
                  <select
                    id="qt-market"
                    value={market}
                    onChange={(e) => setMarket(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  >
                    <option value="Pakistan">Pakistan</option>
                    <option value="UAE / KSA / Oman">UAE / KSA / Oman</option>
                    <option value="UK / USA / Canada">UK / USA / Canada</option>
                    <option value="Germany / China / Global">
                      Germany / Global
                    </option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="qt-timeline"
                    className="text-xs font-medium text-[#D1D1D6]"
                  >
                    Timeline
                  </label>
                  <select
                    id="qt-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  >
                    <option value="ASAP (1–7 days)">ASAP (1–7 days)</option>
                    <option value="2–4 weeks">2–4 weeks</option>
                    <option value="1–2 months">1–2 months</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="qt-budget"
                    className="text-xs font-medium text-[#D1D1D6]"
                  >
                    Budget
                  </label>
                  <select
                    id="qt-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  >
                    <option value="Match Launch Prices">Launch Prices</option>
                    <option value="$250 – $750">$250 – $750</option>
                    <option value="$750 – $2,500">$750 – $2,500</option>
                    <option value="$2,500+ Enterprise">$2,500+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="qt-details"
                  className="text-xs font-medium text-[#D1D1D6]"
                >
                  Project scope &amp; questions *
                </label>
                <textarea
                  id="qt-details"
                  required
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe your project goals, features, ad platforms, or custom requirements..."
                  className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-[#3B82F6] resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-6 py-4 text-sm font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Quote Request...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Quote Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {status === "success" && (
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 flex items-start gap-3 text-xs text-emerald-200 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}
              {status === "error" && (
                <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-4 text-xs text-red-200">
                  {feedback}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

