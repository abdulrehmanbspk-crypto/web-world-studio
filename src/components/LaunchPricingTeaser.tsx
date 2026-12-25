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
  const { addItem, hasItem, currency, openDrawer, hydrated } = useCart();

  return (
    <section className="bg-[#0B0B0D] hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="micro-label text-[#60A5FA]">
              Transparent Launch Prices
            </p>
            <h2
              className="font-display font-bold tracking-[-0.03em] text-white leading-[1.02]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)" }}
            >
              Pick fixed sprints.
              <br />
              Build your own quote.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors cursor-pointer"
            >
              <span>View Quote Cart</span>
            </button>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
            >
              <span>All 31+ Services</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {FEATURED_IDS.map((id) => {
            const svc = getServiceById(id);
            if (!svc) return null;
            const added = hydrated && hasItem(svc.id);
            return (
              <div
                key={svc.id}
                className={`rounded-2xl border p-6 flex flex-col justify-between gap-6 transition-colors ${
                  added
                    ? "border-[#3B82F6]/60 bg-[#3B82F6]/[0.06]"
                    : "border-white/10 bg-[#111114] hover:border-white/25"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#60A5FA]">
                      {svc.priceLabel}
                    </span>
                    {svc.badge && (
                      <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.1em] text-[#D1D1D6]">
                        {svc.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">
                    {svc.name}
                  </h3>
                  <p className="text-sm text-[#8E8E93] leading-relaxed">
                    {svc.shortDesc}
                  </p>
                </div>

                <div className="pt-5 hairline-t flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono font-semibold text-sm text-white">
                      {formatServicePrice(svc, currency)}
                    </p>
                    <p className="text-[11px] text-[#8E8E93] mt-0.5">
                      Est. {svc.turnaround}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => addItem(svc.id)}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      added
                        ? "bg-[#3B82F6] text-white"
                        : "bg-white text-black hover:bg-[#3B82F6] hover:text-white"
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added</span>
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

        <p className="text-xs text-[#8E8E93]">
          All services listed in PKR / USD. Government filing fees and actual
          domain/hosting costs are always transparent and separate.{" "}
          <Link
            href="/services#quote-builder"
            className="text-white underline underline-offset-4 hover:text-[#60A5FA]"
          >
            Jump to interactive quote &amp; work guidance →
          </Link>
        </p>
      </div>
    </section>
  );
}
