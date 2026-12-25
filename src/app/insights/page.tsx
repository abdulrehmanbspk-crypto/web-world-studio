import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InsightsGrid } from "@/components/InsightsGrid";

export const metadata: Metadata = {
  title: "Insights & Playbooks",
  description:
    "Editorial briefs and practical guides from Web Word Studio covering Strategy, Paid Ads, Design, Engineering, and Global Payments.",
};

export default function InsightsPage() {
  return (
    <div className="flex flex-col">
      {/* Dark Editorial Header */}
      <section className="bg-hero-glow border-b border-white/[0.08] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
              Insights &amp; Resources
            </p>
            <h1 className="display-tight mt-3 text-4xl font-bold text-white sm:text-6xl">
              Field notes on engineering, paid ads, and global commerce.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Practical playbooks authored by our delivery team across conversion rate optimization, Meta acquisition, Next.js architecture, and cross-border payments.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Editorial Grid — Light Canvas */}
      <section className="bg-white py-20 text-[#111827] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <InsightsGrid />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-closing-glow border-t border-white/[0.08] py-20 text-center text-white lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="display-tight text-3xl font-bold text-white sm:text-5xl">
            Want our team to audit your funnel?
          </h2>
          <div className="mt-8">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
            >
              Request a Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
