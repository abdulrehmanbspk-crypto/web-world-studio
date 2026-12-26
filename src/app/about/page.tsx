import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Globe, MapPin } from "lucide-react";
import { ImpactStrip } from "@/components/ImpactStrip";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { CONTACT_CONFIG } from "@/config/contact";
import {
  CORE_TEAM,
  FOUNDER,
  GLOBAL_HUBS,
  TEAM_GROUP_IMAGE,
  TEAM_OVERVIEW,
} from "@/data/studio";

export const metadata: Metadata = {
  title: "About & Team",
  description:
    "Meet Web World Studio founder Abdul Rehman and our multidisciplinary leadership team across engineering, performance marketing, brand strategy, and 24/7 operations.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-[#0A0908] min-h-screen">
      {/* Studio Overview & Full Team Banner */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="space-y-5 max-w-4xl">
            <p className="micro-label text-[#EAE8E4]">
              About Web World Studio
            </p>
            <h1
              className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-white"
              style={{ fontSize: "clamp(2.8rem, 6.8vw, 6rem)" }}
            >
              Built by specialists.
              <br />
              Operating 24/7.
            </h1>
            <p className="text-base sm:text-xl text-[#EAE8E4] leading-relaxed max-w-3xl">
              {TEAM_OVERVIEW}
            </p>
          </div>

          {/* All-Team Group Portrait */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-lg border border-white/10 bg-[#141311] p-5 sm:p-8">
            <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-white/10 bg-[#191715]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={TEAM_GROUP_IMAGE}
                alt="Web World Studio Founder and Core Team group portrait"
                className="w-full h-auto block object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6 lg:pl-4">
              <div className="space-y-2">
                <p className="micro-label text-[#EAE8E4]">
                  Leadership &amp; Operations
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                  One integrated team across engineering, media &amp; delivery.
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#9E988F] leading-relaxed">
                From Wah Cantt &amp; Islamabad, our team unites full-stack
                software engineering, Shopify conversion architecture, brand
                strategy, and Meta/Google/TikTok media buying to serve ambitious
                brands across Pakistan, the Middle East, Europe, North America,
                and Asia.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 hairline-t text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-white font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#EAE8E4]" />
                    <span>Headquarters</span>
                  </div>
                  <p className="text-[#9E988F] leading-relaxed">
                    {CONTACT_CONFIG.address.full}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-white font-semibold">
                    <Clock className="w-3.5 h-3.5 text-[#EAE8E4]" />
                    <span>Operating Hours</span>
                  </div>
                  <p className="text-[#9E988F] leading-relaxed">
                    {CONTACT_CONFIG.hours.remote}
                    <br />
                    {CONTACT_CONFIG.hours.physical}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white hover:text-[#191715] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors"
                >
                  <span>Get a Quote</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="hairline-t bg-[#141311] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="space-y-2">
            <p className="micro-label text-[#EAE8E4]">Founder</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Leadership behind every build.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-lg border border-white/10 bg-[#191715] p-6 sm:p-10">
            <div className="lg:col-span-4">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-white/10 bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={FOUNDER.image}
                  alt={`${FOUNDER.name} — ${FOUNDER.role}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex rounded-full border border-white/25 bg-white/[0.06] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#EAE8E4]">
                Founder &amp; Principal
              </span>
              <h3 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
                {FOUNDER.name}
              </h3>
              <p className="text-base sm:text-lg font-medium text-[#EAE8E4]">
                {FOUNDER.role}
              </p>
              <p className="text-base sm:text-lg text-[#EAE8E4] leading-relaxed max-w-2xl">
                {FOUNDER.bio}
              </p>
              <div className="pt-4 hairline-t flex flex-wrap gap-2">
                {[
                  "Meta, Google & TikTok Media Buying",
                  "Next.js & Shopify Architecture",
                  "Conversion Systems",
                  "Global Brand Scaling",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-[#0A0908]/70 px-3.5 py-1.5 text-xs text-[#EAE8E4]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Team Grid (All 7 Remaining Specialists) */}
      <section className="bg-[#0A0908] hairline-t py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="micro-label text-[#EAE8E4]">Core Team</p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
                Specialists running your sprints.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#9E988F] max-w-sm">
              Dedicated leads across client accounts, full-stack engineering,
              partnerships, QA workflow, branding, technical support, and
              regional operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {CORE_TEAM.map((member) => (
              <article
                key={member.id}
                className="group rounded-lg border border-white/10 bg-[#141311] overflow-hidden flex flex-col hover:border-white/25 transition-colors"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#191715]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141311] to-transparent" />
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col gap-2.5">
                  <h3 className="font-display font-bold text-xl text-white">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#EAE8E4] leading-snug">
                    {member.role}
                  </p>
                  <p className="text-xs sm:text-sm text-[#9E988F] leading-relaxed pt-1">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ImpactStrip />

      {/* Markets Served & Physical Studio */}
      <section className="bg-[#0A0908] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="micro-label text-[#EAE8E4]">Global Presence</p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
                Wah Cantt HQ to worldwide markets.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#EAE8E4]">
              <Globe className="w-4 h-4 text-[#EAE8E4]" />
              <span>{CONTACT_CONFIG.markets.summary}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GLOBAL_HUBS.map((hub) => (
              <div
                key={hub.city}
                className="rounded-lg border border-white/10 bg-[#141311] p-6 space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold text-xl text-white">
                    {hub.city}
                  </h3>
                  <span className="font-mono text-[10px] text-[#EAE8E4]">
                    {hub.timezone}
                  </span>
                </div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#9E988F]">
                  {hub.region}
                </p>
                <p className="text-sm text-[#EAE8E4] leading-relaxed pt-2 hairline-t">
                  {hub.focus}
                </p>
                <p className="text-xs text-[#9E988F]">{hub.addressLine}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCTA />
    </div>
  );
}
