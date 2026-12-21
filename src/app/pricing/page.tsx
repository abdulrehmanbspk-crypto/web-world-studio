import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { PRICING_ROWS } from "@/data/agency";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Pricing — 25% Below Market",
  description:
    "Transparent comparison table highlighting Web World Studio's 25% below-market rates across Monthly Media Buying, Starter Storefronts, Custom Software/SaaS, China Sourcing, AI Automation, and Dedicated VAs.",
};

export default function PricingPage() {
  return (
    <div className="bg-white text-[#202124]">
      <section className="border-b border-[#DADCE0] bg-[#F8F9FA]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <SectionHeading
            eyebrow="25% Below Market Rates"
            title="Software-House & Paid Media Rates Without Agency Bloat"
            description="Our globally distributed 6-partner structure operates across US, Canada, Malaysia, Japan, Pakistan, and India—delivering 25% direct cost efficiency straight to clients."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        {/* Desktop Table */}
        <div className="card-google hidden overflow-hidden rounded-2xl lg:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#DADCE0] bg-[#F8F9FA] text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                <th className="px-6 py-4">Package / Engagement</th>
                <th className="px-6 py-4">Typical Market Rate</th>
                <th className="px-6 py-4 text-[#1A73E8]">Web World Studio</th>
                <th className="px-6 py-4">Advantage</th>
                <th className="px-6 py-4">Core Scope</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EAED] text-sm">
              {PRICING_ROWS.map((row) => (
                <tr key={row.id} className="transition hover:bg-[#F8F9FA]">
                  <td className="px-6 py-5 align-top">
                    <p className="font-display text-base font-bold text-[#202124]">
                      {row.packageName}
                    </p>
                    <p className="mt-1 text-xs text-[#5F6368]">
                      {row.division} • {row.turnaround}
                    </p>
                  </td>
                  <td className="px-6 py-5 align-top font-mono text-sm text-[#5F6368] line-through">
                    {row.marketRate}
                  </td>
                  <td className="px-6 py-5 align-top font-display text-lg font-bold text-[#1A73E8]">
                    {row.studioRate}
                  </td>
                  <td className="px-6 py-5 align-top">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#CEEAD6] bg-[#E6F4EA] px-2.5 py-1 text-xs font-semibold text-[#188038]">
                      <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      {row.savingsBadge}
                    </span>
                  </td>
                  <td className="max-w-xs px-6 py-5 align-top text-xs leading-relaxed text-[#5F6368]">
                    {row.scopeSummary}
                  </td>
                  <td className="px-6 py-5 text-right align-top">
                    <Link
                      href="/about#contact"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1A73E8] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1557B0]"
                    >
                      Start Scope
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile & Tablet Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:hidden">
          {PRICING_ROWS.map((row) => (
            <div key={row.id} className="card-google rounded-2xl p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#5F6368]">
                    {row.division}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-[#202124]">
                    {row.packageName}
                  </h2>
                </div>
                <span className="rounded-full border border-[#CEEAD6] bg-[#E6F4EA] px-2.5 py-1 text-[11px] font-semibold text-[#188038]">
                  {row.savingsBadge}
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-3 border-y border-[#E8EAED] py-3">
                <span className="font-display text-2xl font-bold text-[#1A73E8]">
                  {row.studioRate}
                </span>
                <span className="font-mono text-xs text-[#5F6368] line-through">
                  {row.marketRate}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#5F6368]">
                {row.scopeSummary}
              </p>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-[#5F6368]">
                  Timeline: {row.turnaround}
                </span>
                <Link
                  href="/about#contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1A73E8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1557B0]"
                >
                  Start Scope
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Multi-Division Bundle CTA */}
        <div className="card-google mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#F8F9FA] p-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1A73E8]">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Full-Stack Software &amp; Media Bundling</span>
            </div>
            <h3 className="mt-2 text-2xl font-bold text-[#202124]">
              Bundle Paid Media Buying, Shopify / Next.js Coding &amp; China Sourcing
            </h3>
            <p className="mt-2 text-sm text-[#5F6368]">
              Combine divisions under one Partner Lead with milestone transparency and zero agency markups.
            </p>
          </div>
          <Link
            href="/about#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1A73E8] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1557B0]"
          >
            Book Strategy Call
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
