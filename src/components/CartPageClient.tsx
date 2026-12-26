"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Loader2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import { CONTACT_CONFIG } from "@/config/contact";
import {
  SERVICES,
  formatCartSummaryText,
  formatNumber,
  formatServicePrice,
  getServiceById,
} from "@/data/services";
import { trackEvent } from "@/lib/analytics";
import { submitAgencyForm } from "@/lib/web3forms";
import type { CurrencyView } from "@/types/studio";

export function CartPageClient() {
  const searchParams = useSearchParams();
  const addParam = searchParams.get("add");
  const addedParamRef = useRef<string | null>(null);

  const {
    items,
    currency,
    setCurrency,
    addItem,
    decrementItem,
    removeItem,
    clearCart,
    totals,
    hydrated,
  } = useCart();

  // Optional ?add=serviceId support (e.g. from Portfolio "Build Something Similar")
  useEffect(() => {
    if (!hydrated || !addParam || addedParamRef.current === addParam) return;
    if (getServiceById(addParam)) {
      addItem(addParam);
      addedParamRef.current = addParam;
    }
  }, [hydrated, addParam, addItem]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("JazzCash");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const orderSummary = useMemo(
    () =>
      [
        formatCartSummaryText(items, currency, {
          name,
          email,
          phone,
          company,
          notes,
        }),
        "",
        `Preferred Payment Method: ${paymentMethod}`,
        `Milestone Terms: ${CONTACT_CONFIG.payments.milestonePolicy}`,
      ].join("\n"),
    [items, currency, name, email, phone, company, notes, paymentMethod]
  );

  async function handleCopy(val: string, key: string) {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  }

  async function handleOrderSubmit(e: FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;

    setStatus("submitting");
    setFeedback("");
    trackEvent.beginCheckout(totals.totalItems, totals.oneTimeUsd);

    const res = await submitAgencyForm({
      subject: `New Order Submission — ${name}${company ? ` (${company})` : ""}`,
      name,
      email,
      message: orderSummary,
      honeypot,
      extraFields: {
        source: "cart-order-checkout",
        phone,
        company,
        payment_method: paymentMethod,
        total_items: String(totals.totalItems),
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

  const currencyOptions: { value: CurrencyView; label: string }[] = [
    { value: "BOTH", label: "PKR / USD" },
    { value: "PKR", label: "PKR" },
    { value: "USD", label: "USD" },
  ];

  return (
    <div className="bg-[#0A0908] min-h-screen pt-32 sm:pt-40 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 hairline-b">
          <div className="space-y-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#9E988F] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Continue Browsing Services</span>
            </Link>
            <h1
              className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.95] text-white"
              style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.8rem)" }}
            >
              Shopping Cart &amp; Order
            </h1>
            <p className="text-sm sm:text-base text-[#9E988F] max-w-2xl">
              Review your selected products and Launch Price services, choose a
              payment rail, and confirm your order. Looking for a tailored
              custom proposal instead?{" "}
              <Link
                href="/quote"
                className="text-[#EAE8E4] hover:text-white underline underline-offset-4"
              >
                Use the separate Get a Quote page →
              </Link>
            </p>
          </div>

          <div className="inline-flex rounded-full border border-white/15 bg-[#141311] p-1 self-start lg:self-end">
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
        </div>

        {/* Main 2-column Checkout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Cart Items + Payment Rails */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-lg border border-white/10 bg-[#141311] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <ShoppingCart className="w-4 h-4 text-[#EAE8E4]" />
                  <h2 className="font-display font-bold text-xl text-white">
                    Cart Items ({hydrated ? totals.totalItems : 0})
                  </h2>
                </div>
                {hydrated && items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-[#9E988F] hover:text-red-400 transition-colors cursor-pointer"
                  >
                    Clear cart
                  </button>
                )}
              </div>

              {!hydrated || items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/15 bg-[#0A0908]/70 p-10 text-center space-y-5">
                  <p className="text-base font-medium text-white">
                    Your cart is empty
                  </p>
                  <p className="text-xs sm:text-sm text-[#9E988F] max-w-md mx-auto">
                    Add any fixed-price service or product from our Services
                    catalog to begin your order.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white hover:text-[#191715] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                    >
                      <span>Browse Services</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/quote"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors"
                    >
                      <span>Request Custom Quote</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((entry) => {
                    const svc = getServiceById(entry.serviceId);
                    if (!svc) return null;
                    return (
                      <div
                        key={svc.id}
                        className="rounded-xl border border-white/10 bg-[#191715] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#EAE8E4]">
                            {svc.priceLabel} • Est. {svc.turnaround}
                          </span>
                          <h3 className="font-display font-bold text-lg text-white">
                            {svc.name}
                          </h3>
                          <p className="text-xs font-mono text-[#EAE8E4]">
                            {formatServicePrice(svc, currency)}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <div className="inline-flex items-center rounded-full border border-white/15 bg-[#0A0908]/80 p-1">
                            <button
                              type="button"
                              onClick={() => decrementItem(svc.id)}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                              aria-label={`Decrease ${svc.name}`}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-mono text-white">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => addItem(svc.id)}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                              aria-label={`Increase ${svc.name}`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(svc.id)}
                            className="p-2 text-[#9E988F] hover:text-red-400 transition-colors cursor-pointer"
                            aria-label={`Remove ${svc.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Totals Breakdown */}
              {hydrated && items.length > 0 && (
                <div className="pt-5 hairline-t space-y-2.5 text-sm">
                  {(totals.oneTimePkr > 0 || totals.oneTimeUsd > 0) && (
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[#9E988F]">
                        One-time Launch subtotal
                      </span>
                      <span className="font-mono font-bold text-lg text-white text-right">
                        {currency === "USD" && totals.oneTimeUsd > 0
                          ? `USD ${formatNumber(totals.oneTimeUsd)}${totals.hasPkrOnlyItems ? " + PKR-only" : ""}`
                          : currency === "PKR"
                            ? `PKR ${formatNumber(totals.oneTimePkr)}`
                            : `PKR ${formatNumber(totals.oneTimePkr)}${totals.oneTimeUsd > 0 ? ` / USD ${formatNumber(totals.oneTimeUsd)}` : ""}`}
                      </span>
                    </div>
                  )}
                  {(totals.monthlyPkr > 0 || totals.monthlyUsd > 0) && (
                    <div className="flex items-baseline justify-between gap-4 text-xs">
                      <span className="text-[#9E988F]">Monthly recurring</span>
                      <span className="font-mono text-[#EAE8E4]">
                        PKR {formatNumber(totals.monthlyPkr)} / USD{" "}
                        {formatNumber(totals.monthlyUsd)} / month
                      </span>
                    </div>
                  )}
                  {totals.customQuoteCount > 0 && (
                    <div className="flex items-baseline justify-between gap-4 text-xs">
                      <span className="text-[#9E988F]">Custom quote items</span>
                      <span className="text-[#EAE8E4] font-medium">
                        {totals.customQuoteCount} confirmed upon review
                      </span>
                    </div>
                  )}
                  {totals.variableFeeNotes.map((note) => (
                    <p key={note} className="text-xs text-[#9E988F]">
                      • {note}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Add Popular Products if cart has few items */}
            <div className="rounded-lg border border-white/10 bg-[#141311] p-6 space-y-4">
              <p className="micro-label">Quick Add Services</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES.slice(0, 4).map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => addItem(svc.id)}
                    className="text-left rounded-xl border border-white/10 bg-[#191715] hover:border-white p-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">
                        {svc.name}
                      </p>
                      <p className="text-[11px] font-mono text-[#9E988F] mt-0.5">
                        {formatServicePrice(svc, currency)}
                      </p>
                    </div>
                    <Plus className="w-4 h-4 text-[#EAE8E4] shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Rails & Milestone Structure */}
            <div className="rounded-lg border border-white/10 bg-[#141311] p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#EAE8E4]" />
                    <h2 className="font-display font-bold text-lg text-white">
                      Payment Methods &amp; Terms
                    </h2>
                  </div>
                  <p className="text-xs text-[#9E988F]">
                    {CONTACT_CONFIG.payments.milestonePolicy} • International:{" "}
                    {CONTACT_CONFIG.payments.internationalRails.join(", ")}
                  </p>
                </div>
                <ShieldCheck className="w-5 h-5 text-[#EAE8E4] shrink-0" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {CONTACT_CONFIG.payments.localAccounts.map((acc) => (
                  <div
                    key={acc.provider}
                    className="rounded-xl border border-white/10 bg-[#191715] p-4 space-y-2"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#EAE8E4]">
                      {acc.provider}
                    </p>
                    <p className="text-xs text-[#EAE8E4]">
                      Title: <strong className="text-white">{acc.accountTitle}</strong>
                    </p>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-white">
                      <span>{acc.accountNumber}</span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(acc.accountNumber, `${acc.provider}-num`)
                        }
                        className="text-[#9E988F] hover:text-white cursor-pointer"
                        aria-label={`Copy ${acc.provider} account number`}
                      >
                        {copiedId === `${acc.provider}-num` ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                    {acc.iban && (
                      <div className="flex items-center justify-between gap-2 pt-1 hairline-t text-[11px] font-mono text-[#9E988F]">
                        <span className="truncate">{acc.iban}</span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(acc.iban!, `${acc.provider}-iban`)
                          }
                          className="text-[#9E988F] hover:text-white shrink-0 cursor-pointer"
                          aria-label={`Copy ${acc.provider} IBAN`}
                        >
                          {copiedId === `${acc.provider}-iban` ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Order Checkout Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <form
              onSubmit={handleOrderSubmit}
              className="rounded-lg border border-white/10 bg-[#141311] p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1">
                <p className="micro-label text-[#EAE8E4]">Order Checkout</p>
                <h2 className="font-display font-bold text-2xl text-white">
                  Confirm &amp; place your order
                </h2>
                <p className="text-xs text-[#9E988F]">
                  Submit your cart order and preferred payment rail. We send
                  your kickoff invoice and milestone schedule to your email.
                </p>
              </div>

              {/* Honeypot */}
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
                  htmlFor="cart-name"
                  className="text-xs font-medium text-[#EAE8E4]"
                >
                  Full name *
                </label>
                <input
                  id="cart-name"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-white/15 bg-[#0A0908]/80 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="cart-email"
                    className="text-xs font-medium text-[#EAE8E4]"
                  >
                    Email address *
                  </label>
                  <input
                    id="cart-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.com"
                    className="w-full rounded-xl border border-white/15 bg-[#0A0908]/80 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="cart-phone"
                    className="text-xs font-medium text-[#EAE8E4]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="cart-phone"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 / +971 / +44..."
                    className="w-full rounded-xl border border-white/15 bg-[#0A0908]/80 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="cart-company"
                    className="text-xs font-medium text-[#EAE8E4]"
                  >
                    Brand / Company
                  </label>
                  <input
                    id="cart-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Business name"
                    className="w-full rounded-xl border border-white/15 bg-[#0A0908]/80 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="cart-payment"
                    className="text-xs font-medium text-[#EAE8E4]"
                  >
                    Payment rail
                  </label>
                  <select
                    id="cart-payment"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0A0908] px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
                  >
                    <option value="JazzCash">JazzCash (03165384848)</option>
                    <option value="JS Bank">JS Bank (03165384848)</option>
                    <option value="Zindigi by JS">Zindigi by JS</option>
                    <option value="Bank Transfer / IBAN">
                      Bank Transfer / IBAN
                    </option>
                    <option value="Wise">Wise (International)</option>
                    <option value="Payoneer">Payoneer (International)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="cart-notes"
                  className="text-xs font-medium text-[#EAE8E4]"
                >
                  Order instructions / reference links
                </label>
                <textarea
                  id="cart-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share domain, business overview, or transaction reference if advance already sent..."
                  className="w-full rounded-xl border border-white/15 bg-[#0A0908]/80 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting" || items.length === 0}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white hover:text-[#191715] px-6 py-4 text-sm font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-50 cursor-pointer"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Placing Order...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Order</span>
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

