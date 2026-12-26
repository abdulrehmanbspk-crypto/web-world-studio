import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CapabilitiesAccordion } from "@/components/CapabilitiesAccordion";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { ProcessSection } from "@/components/ProcessSection";
import { CAPABILITY_PILLARS } from "@/data/studio";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Performance media buying, Next.js web engineering, Shopify e-commerce systems, brand identity & UI/UX design, and automated retention flows under one roof.",
  alternates: {
    canonical: "/capabilities",
  },
};

export default function CapabilitiesPage() {
  return (
    <div className="bg-black min-h-screen">
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
          <p className="micro-label text-[#60A5FA]">Capabilities</p>
          <h1
            className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-white max-w-4xl"
            style={{ fontSize: "clamp(2.8rem, 6.8vw, 6rem)" }}
          >
            Full-stack execution.
            <br />
            Zero handoff drag.
          </h1>
          <p className="text-base sm:text-lg text-[#D1D1D6] max-w-2xl leading-relaxed">
            Every pillar pairs senior engineering, conversion-focused design,
            and measurable acquisition strategy — available modularly at
            transparent PKR / USD Launch prices or as custom retainers.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-6 py-3 text-sm font-semibold transition-colors"
            >
              <span>Browse Launch Prices</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services#quote-builder"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#3B82F6] px-6 py-3 text-sm font-medium text-white transition-colors"
            >
              <span>Build a Custom Quote</span>
            </Link>
          </div>
        </div>
      </section>

      <CapabilitiesAccordion />

      {/* Quick matrix linking capabilities directly to service categories */}
      <section className="bg-black hairline-t py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="space-y-2">
            <p className="micro-label">Jump straight to pricing</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Explore services by pillar
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITY_PILLARS.map((pillar) => (
              <Link
                key={pillar.id}
                href={`/services?category=${pillar.targetCategory}`}
                className="group rounded-2xl border border-white/10 bg-[#0B0B0D] hover:border-[#3B82F6] p-7 flex flex-col justify-between gap-8 transition-colors"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xs text-[#60A5FA]">
                    {pillar.index} / 05
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white group-hover:text-[#60A5FA] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#8E8E93] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                  <span>View Services</span>
                  <ArrowUpRight className="w-4 h-4 text-[#3B82F6]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <PreFooterCTA />
    </div>
  );
}
