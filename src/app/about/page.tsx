import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Globe,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { ImpactStrip } from "@/components/ImpactStrip";
import { LiveGlobalClocks } from "@/components/LiveGlobalClocks";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { StudioMark } from "@/components/StudioLogo";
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

const TEAM_DEPARTMENTS: Record<string, string> = {
  "ghulam-ul-hassan": "Accounts & Delivery",
  zafran: "Engineering & Ops",
  "kashan-butt": "Partnerships & Growth",
  "hammad-ali": "Workflow & QA",
  "hassan-malik": "Brand & Strategy",
  "museeb-ahmed": "Technical Support",
  "muhammad-khan": "Pakistan Operations",
};

const OPERATING_PRINCIPLES = [
  {
    index: "01",
    title: "Direct Principal Access",
    detail:
      "You work directly with the founder, engineering manager, and delivery leads executing your project — never passed to junior layers after signing.",
  },
  {
    index: "02",
    title: "100% IP & Account Ownership",
    detail:
      "Domains, GitHub repositories, Figma files, Shopify admin, and ad accounts remain strictly under your legal ownership from day one.",
  },
  {
    index: "03",
    title: "Transparent 50/50 Milestones",
    detail:
      "Clear written scopes paired with published PKR & USD Launch prices and a simple 50% advance / 50% on delivery milestone policy.",
  },
  {
    index: "04",
    title: "Live Global Overlap",
    detail:
      "24/7 remote delivery designed around New York, London, Dubai, and Islamabad working hours so feedback never stalls overnight.",
  },
];

const DEPARTMENT_MATRIX = [
  {
    index: "01",
    department: "Engineering & Architecture",
    scope: "Next.js platforms, custom web apps, Shopify stores, APIs & speed tuning",
    leads: "Zafran • Abdul Rehman",
  },
  {
    index: "02",
    department: "Performance Media & Growth",
    scope: "Meta, Google, TikTok ads, server-side CAPI/GA4 tracking & funnel CRO",
    leads: "Abdul Rehman • Hassan Malik",
  },
  {
    index: "03",
    department: "Brand & Conversion Design",
    scope: "Identity systems, UI/UX design sprints, positioning & go-to-market messaging",
    leads: "Hassan Malik",
  },
  {
    index: "04",
    department: "Client Accounts, QA & Delivery",
    scope: "Onboarding, sprint coordination, milestone tracking & pre-launch QA",
    leads: "Ghulam-ul-Hassan • Hammad Ali",
  },
  {
    index: "05",
    department: "Partnerships, Support & Regional Ops",
    scope: "Global B2B alliances, post-launch stability & Pakistan on-ground execution",
    leads: "Kashan Butt • Museeb Ahmed • Muhammad Khan",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#0A0908] min-h-screen">
      {/* Studio Monograph Hero */}
      <section className="relative overflow-hidden pt-32 sm:pt-40 pb-16 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -right-24 top-20 opacity-[0.06] text-white"
        >
          <StudioMark size={420} staticMode />
        </div>
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="micro-label text-[#EAE8E4]">
                About Web World Studio — Monograph
              </p>
              <h1
                className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.93] text-white"
                style={{ fontSize: "clamp(2.6rem, 6.8vw, 6rem)" }}
              >
                Built by specialists.
                <br />
                Operating 24/7.
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm sm:text-base text-[#EAE8E4]/90 leading-relaxed">
                {TEAM_OVERVIEW}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Services</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors"
                >
                  <span>Get a Quote</span>
                </Link>
              </div>
            </div>
          </div>

          {/* US / Global Readiness Fact Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-white/10 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {[
              { label: "Client Ownership", value: "100% IP & Code" },
              { label: "Milestone Terms", value: "50% / 50% Split" },
              { label: "Pricing Transparency", value: "PKR & USD Published" },
              { label: "Global Coverage", value: "EST • GMT • GST • PKT" },
            ].map((fact) => (
              <div key={fact.label} className="py-5 px-3 sm:px-6 space-y-1">
                <p className="micro-label">{fact.label}</p>
                <p className="font-display font-bold text-base sm:text-lg text-white">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>

          {/* All-Team Gallery Frame */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-xl border border-white/10 bg-[#141311] p-5 sm:p-8">
            <figure className="lg:col-span-6 space-y-3">
              <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#191715]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={TEAM_GROUP_IMAGE}
                  alt="Web World Studio Founder and Core Team group portrait"
                  className="w-full h-auto block object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#9E988F] px-1">
                <span>Fig. 01 — Founder &amp; Core Team</span>
                <span>Wah Cantt HQ</span>
              </figcaption>
            </figure>

            <div className="lg:col-span-6 space-y-6 lg:pl-4">
              <div className="space-y-2.5">
                <p className="micro-label text-[#EAE8E4]">
                  One Accountable Studio
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-[1.08]">
                  Engineering, media &amp; delivery aligned under one roof.
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#9E988F] leading-relaxed">
                From Wah Cantt &amp; Islamabad, our team builds custom Next.js
                platforms, high-converting Shopify storefronts, brand systems,
                and Meta/Google/TikTok acquisition pipelines for ambitious
                founders across the United States, UK, Europe, Middle East,
                Pakistan, and Asia.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 hairline-t text-xs">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#EAE8E4]" />
                    <span>Headquarters</span>
                  </div>
                  <p className="text-[#9E988F] leading-relaxed">
                    {CONTACT_CONFIG.address.full}
                  </p>
                </div>
                <div className="space-y-1.5">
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
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles (US & Global Buyer Trust) */}
      <section className="hairline-t bg-[#191715] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="micro-label text-[#EAE8E4]">How We Work</p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
                Standards global buyers expect.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#EAE8E4]">
              <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
              <span>Written scope on every sprint</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {OPERATING_PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="rounded-lg border border-white/10 bg-[#141311] p-6 space-y-4 hover:border-[var(--accent-border)] transition-colors"
              >
                <span className="font-mono text-xs text-[var(--accent)] tracking-[0.12em]">
                  {item.index}
                </span>
                <h3 className="font-display font-bold text-xl text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9E988F] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Global Clocks Band */}
      <section className="hairline-t bg-[#0A0908] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="micro-label text-[#EAE8E4]">Live Desk Time Zones</p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
                Synchronized with your market.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#EAE8E4]">
              <Globe className="w-4 h-4 text-[#EAE8E4]" />
              <span>{CONTACT_CONFIG.markets.summary}</span>
            </div>
          </div>

          <LiveGlobalClocks variant="grid" />
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="hairline-t bg-[#141311] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="space-y-2">
            <p className="micro-label text-[#EAE8E4]">Founder &amp; Principal</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Leadership behind every build.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-xl border border-white/10 bg-[#191715] p-6 sm:p-10">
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

            <div className="lg:col-span-8 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-tint)] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#EAE8E4]">
                <span className="h-1.5 w-1.5 rotate-45 bg-[var(--accent)]" />
                <span>00 • Founder</span>
              </span>
              <div className="space-y-1.5">
                <h3 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
                  {FOUNDER.name}
                </h3>
                <p className="text-base sm:text-lg font-medium text-[#EAE8E4]">
                  {FOUNDER.role}
                </p>
              </div>

              <blockquote className="pl-5 border-l-2 border-[var(--accent)] font-display text-lg sm:text-2xl text-white leading-snug max-w-2xl">
                &ldquo;Great web engineering and profitable media buying are one
                system. When the same accountable team owns both, brands stop
                losing money between clicks and code.&rdquo;
              </blockquote>

              <p className="text-sm sm:text-base text-[#EAE8E4]/85 leading-relaxed max-w-2xl">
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

      {/* Numbered Core Team Roster (All 7 Remaining Specialists) */}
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
            {CORE_TEAM.map((member, idx) => (
              <article
                key={member.id}
                className="group rounded-xl border border-white/10 bg-[#141311] overflow-hidden flex flex-col hover:border-white/25 transition-colors"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#191715]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141311] via-[#141311]/40 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-black/65 backdrop-blur-sm border border-white/20 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white on-dark-media">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col gap-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {TEAM_DEPARTMENTS[member.id] || "Core Team"}
                  </p>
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

      {/* Department Matrix (Factual Org Architecture) */}
      <section className="bg-[#191715] hairline-t py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="space-y-2">
            <p className="micro-label text-[#EAE8E4]">
              Department Architecture
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              How every engagement is staffed.
            </h2>
          </div>

          <div className="border-t border-white/10">
            {DEPARTMENT_MATRIX.map((row) => (
              <div
                key={row.index}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-6 hairline-b items-baseline hover:bg-white/[0.04] px-2 -mx-2 rounded-lg transition-colors"
              >
                <span className="md:col-span-1 font-mono text-xs text-[var(--accent)]">
                  {row.index}
                </span>
                <h3 className="md:col-span-3 font-display font-bold text-lg text-white">
                  {row.department}
                </h3>
                <p className="md:col-span-5 text-sm text-[#9E988F] leading-relaxed">
                  {row.scope}
                </p>
                <p className="md:col-span-3 text-xs font-mono text-[#EAE8E4] md:text-right">
                  {row.leads}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImpactStrip />

      {/* Markets Served & Physical Studio */}
      <section className="bg-[#0A0908] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="space-y-3">
            <p className="micro-label text-[#EAE8E4]">Regional Presence</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Wah Cantt HQ to worldwide markets.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GLOBAL_HUBS.map((hub) => (
              <div
                key={hub.city}
                className="rounded-lg border border-white/10 bg-[#141311] p-6 space-y-3 hover:border-white/25 transition-colors"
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
