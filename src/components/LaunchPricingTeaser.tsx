"use client";

import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { formatServicePrice, getServiceById } from "@/data/services";

const FEATURED_IDS = [
  "business-website",
  "shopify-store",
  "custom-web-app",
  "facebook-instagram-ads",
  "logo-brand-kit",
  "us-llc-filing",
];

export function LaunchPricingTeaser() {
  const { addItem, hasItem, currency, hydrated } = useCart();

  return (
    <section className="bg-[#0A0908] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 hairline-b">
          <div className="space-y-3">
            <p className="micro-label">Transparent Launch Prices</p>
            <h2
              className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)" }}
            >
              Fixed sprints. Direct ordering.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
            >
              <span>Shopping Cart (/cart)</span>
            </Link>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
            >
              <span>All 31+ Services</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Clean 2-column or 3-column hairline catalog rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
          {FEATURED_IDS.map((id) => {
            const svc = getServiceById(id);
            if (!svc) return null;
            const added = hydrated && hasItem(svc.id);
            return (
              <div
                key={svc.id}
                className={`border-r border-b border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-7 transition-colors ${
                  added
                    ? "bg-[#191715] shadow-[inset_0_2px_0_0_var(--accent)]"
                    : "bg-[#0A0908] hover:bg-[#141311]"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#9E988F]">
                      {svc.priceLabel}
                    </span>
                    {svc.badge && (
                      <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[var(--accent)]">
                        {svc.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">
                    {svc.name}
                  </h3>
                  <p className="text-sm text-[#9E988F] leading-relaxed">
                    {svc.shortDesc}
                  </p>
                </div>

                <div className="pt-5 hairline-t flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono font-semibold text-sm text-white">
                      {formatServicePrice(svc, currency)}
                    </p>
                    <p className="text-[11px] text-[#9E988F] mt-0.5">
                      Est. {svc.turnaround}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => addItem(svc.id)}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      added
                        ? "bg-white text-[#191715]"
                        : "border border-white/25 text-white hover:bg-[#EAE8E4] hover:text-[#191715]"
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>In Cart</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-[#9E988F]">
          All services listed in PKR / USD. Government filing fees and actual
          domain/hosting costs are always transparent and separate.{" "}
          <Link
            href="/quote"
            className="text-white underline underline-offset-4 hover:text-[#EAE8E4]"
          >
            Need a multi-service custom proposal? Get a Quote →
          </Link>
        </p>
      </div>
    </section>
  );
}
