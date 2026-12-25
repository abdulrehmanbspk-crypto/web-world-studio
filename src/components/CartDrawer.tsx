"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import {
  formatNumber,
  formatServicePrice,
  getServiceById,
} from "@/data/services";
import type { CurrencyView } from "@/types/studio";

export function CartDrawer() {
  const {
    items,
    currency,
    setCurrency,
    isDrawerOpen,
    closeDrawer,
    addItem,
    decrementItem,
    removeItem,
    clearCart,
    totals,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isDrawerOpen, closeDrawer]);

  const currencyOptions: { value: CurrencyView; label: string }[] = [
    { value: "BOTH", label: "PKR / USD" },
    { value: "PKR", label: "PKR" },
    { value: "USD", label: "USD" },
  ];

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Slide-over panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Selected services quote cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#0B0B0D] border-l border-white/10 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 hairline-b flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-[#3B82F6]" />
                <div>
                  <h2 className="font-display font-semibold text-base text-white">
                    Your Quote Cart
                  </h2>
                  <p className="text-xs text-[#8E8E93]">
                    {totals.totalItems}{" "}
                    {totals.totalItems === 1 ? "service" : "services"} selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="p-2 rounded-full border border-white/10 hover:border-white/30 text-white/70 hover:text-white transition-colors cursor-pointer"
                aria-label="Close quote cart"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Currency switcher */}
            <div className="px-6 py-3 hairline-b flex items-center justify-between bg-black/40">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
                Display currency
              </span>
              <div className="inline-flex rounded-full border border-white/10 bg-[#111114] p-0.5">
                {currencyOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setCurrency(opt.value)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                      currency === opt.value
                        ? "bg-white text-black"
                        : "text-[#8E8E93] hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
              {items.length === 0 ? (
                <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center px-4">
                  <div className="w-12 h-12 rounded-full border border-white/10 bg-[#111114] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-5 h-5 text-[#8E8E93]" />
                  </div>
                  <p className="text-sm font-medium text-white mb-1.5">
                    No services selected yet
                  </p>
                  <p className="text-xs text-[#8E8E93] max-w-[260px] mb-6">
                    Explore our Launch price catalog to build a custom scope,
                    estimate totals, and unlock tailored work guidance.
                  </p>
                  <Link
                    href="/services"
                    onClick={closeDrawer}
                    className="inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                  >
                    <span>Browse Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                items.map((entry) => {
                  const svc = getServiceById(entry.serviceId);
                  if (!svc) return null;
                  return (
                    <div
                      key={svc.id}
                      className="rounded-xl border border-white/10 bg-[#111114] p-4 flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#60A5FA]">
                            {svc.priceLabel}
                          </span>
                          <h3 className="text-sm font-medium text-white mt-0.5">
                            {svc.name}
                          </h3>
                          <p className="text-xs text-[#D1D1D6] font-mono mt-1">
                            {formatServicePrice(svc, currency)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(svc.id)}
                          className="p-1.5 text-[#8E8E93] hover:text-red-400 transition-colors cursor-pointer shrink-0"
                          aria-label={`Remove ${svc.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2 hairline-t">
                        <span className="text-[11px] text-[#8E8E93]">
                          Est. {svc.turnaround}
                        </span>
                        <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/60 px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() => decrementItem(svc.id)}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                            aria-label={`Decrease quantity for ${svc.name}`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-mono text-white">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => addItem(svc.id)}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                            aria-label={`Increase quantity for ${svc.name}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer totals & CTA */}
            {items.length > 0 && (
              <div className="px-6 py-5 hairline-t bg-black space-y-4">
                <div className="space-y-2 text-xs">
                  {(totals.oneTimePkr > 0 || totals.oneTimeUsd > 0) && (
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[#8E8E93]">
                        One-time Launch total
                      </span>
                      <span className="font-mono font-medium text-white text-right">
                        {currency === "USD" && totals.oneTimeUsd > 0
                          ? `USD ${formatNumber(totals.oneTimeUsd)}${totals.hasPkrOnlyItems ? " +" : ""}`
                          : currency === "PKR"
                            ? `PKR ${formatNumber(totals.oneTimePkr)}`
                            : `PKR ${formatNumber(totals.oneTimePkr)}${totals.oneTimeUsd > 0 ? ` / USD ${formatNumber(totals.oneTimeUsd)}` : ""}`}
                      </span>
                    </div>
                  )}

                  {(totals.monthlyPkr > 0 || totals.monthlyUsd > 0) && (
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[#8E8E93]">Monthly recurring</span>
                      <span className="font-mono text-[#D1D1D6] text-right">
                        {currency === "USD"
                          ? `USD ${formatNumber(totals.monthlyUsd)} / mo`
                          : currency === "PKR"
                            ? `PKR ${formatNumber(totals.monthlyPkr)} / mo`
                            : `PKR ${formatNumber(totals.monthlyPkr)} / USD ${formatNumber(totals.monthlyUsd)} / mo`}
                      </span>
                    </div>
                  )}

                  {totals.customQuoteCount > 0 && (
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[#8E8E93]">Custom quote items</span>
                      <span className="text-[#60A5FA] font-medium">
                        {totals.customQuoteCount} scoped on call
                      </span>
                    </div>
                  )}

                  {totals.variableFeeNotes.length > 0 && (
                    <p className="text-[11px] text-[#8E8E93] pt-1 leading-relaxed">
                      Excludes pass-through costs:{" "}
                      {totals.variableFeeNotes.length === 1
                        ? totals.variableFeeNotes[0]
                        : `${totals.variableFeeNotes.length} items include actual/government fees or order %.`}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Link
                    href="/services#quote-builder"
                    onClick={closeDrawer}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                  >
                    <span>Finalize Quote & Guidance</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <div className="flex items-center justify-between pt-1">
                    <Link
                      href="/services"
                      onClick={closeDrawer}
                      className="text-xs text-[#8E8E93] hover:text-white transition-colors"
                    >
                      + Add more services
                    </Link>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs text-[#8E8E93] hover:text-red-400 transition-colors cursor-pointer"
                    >
                      Clear cart
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
