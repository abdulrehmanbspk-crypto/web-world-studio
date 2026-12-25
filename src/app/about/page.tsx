import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImpactStrip } from "@/components/ImpactStrip";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { MEDIA } from "@/data/media";
import { GLOBAL_HUBS } from "@/data/studio";

export const metadata: Metadata = {
  title: "About",
  description:
    "Web World Studio unites engineering precision, editorial design, and performance marketing across London, Dubai, US, and Islamabad.",
};

export default function AboutPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Hero */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="space-y-5 max-w-4xl">
            <p className="micro-label text-[#60A5FA]">About Web World Studio</p>
            <h1
              className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-white"
              style={{ fontSize: "clamp(2.8rem, 6.8vw, 6rem)" }}
            >
              One accountable studio.
              <br />
              Built for global speed.
            </h1>
            <p className="text-base sm:text-xl text-[#D1D1D6] leading-relaxed max-w-2xl">
              We started Web World Studio to solve the single biggest bottleneck
              facing modern brands: disconnected design, engineering, e-commerce
              operations, and paid media teams.
            </p>
          </div>

          {/* Architectural studio banner */}
          <div className="relative aspect-[16/9] max-h-[560px] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0B0B0D]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={MEDIA.studio.banner.image}
              alt={MEDIA.studio.banner.alt}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/90">
                London • Dubai • United States • Islamabad
              </p>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
              >
                <span>See Launch Prices</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="hairline-t py-20 sm:py-28 bg-[#0B0B0D]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="micro-label">Operating Principles</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Craft meets commercial clarity.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                num: "01",
                title: "Speed is a feature",
                body: "Whether launching a Next.js web app or fixing a slow Shopify theme, sub-second speed protects conversion and lowers ad CPM drag.",
              },
              {
                num: "02",
                title: "Transparent pricing",
                body: "Founders shouldn't sit through four sales calls to learn a starting price. Every core sprint ships with published PKR / USD Launch prices.",
              },
              {
                num: "03",
                title: "Signal before scale",
                body: "We verify tracking, attribution, checkout friction, and retention automation before advising brands to scale ad budgets.",
              },
              {
                num: "04",
                title: "100% client ownership",
                body: "Domains, GitHub repositories, Vercel hosting, Shopify stores, Figma systems, and ad accounts remain strictly under your ownership.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-white/10 bg-[#111114] p-7 space-y-3"
              >
                <span className="font-mono text-xs text-[#60A5FA]">
                  {item.num}
                </span>
                <h3 className="font-display font-bold text-xl text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#8E8E93] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImpactStrip />

      {/* Global Hubs */}
      <section className="bg-black py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="micro-label text-[#60A5FA]">Global Presence</p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
                Serving UK, UAE, US &amp; Pakistan seamlessly.
              </h2>
              <p className="text-sm sm:text-base text-[#8E8E93] leading-relaxed max-w-lg">
                Our distributed model bridges strategy desks in Western and GCC
                time zones with a dedicated engineering core in Islamabad for
                fast, reliable turnaround.
              </p>
            </div>

            <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={MEDIA.studio.collaboration.image}
                alt={MEDIA.studio.collaboration.alt}
                className="w-full h-full object-cover opacity-80"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
            {GLOBAL_HUBS.map((hub) => (
              <div
                key={hub.city}
                className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-6 space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold text-xl text-white">
                    {hub.city}
                  </h3>
                  <span className="font-mono text-[10px] text-[#60A5FA]">
                    {hub.timezone}
                  </span>
                </div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#8E8E93]">
                  {hub.region}
                </p>
                <p className="text-sm text-[#D1D1D6] leading-relaxed pt-2 hairline-t">
                  {hub.focus}
                </p>
                <p className="text-xs text-[#8E8E93]">{hub.addressLine}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCTA />
    </div>
  );
}
