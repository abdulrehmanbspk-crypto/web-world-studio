import Link from "next/link";
import { ArrowRight, Camera, Check, Globe2, Sparkles } from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import {
  CASE_STUDIES,
  FRAMEWORK_HIGHLIGHTS,
  FRAMEWORK_TICKER_PILLS,
  HERO_STATS,
  MARQUEE_PLATFORMS,
  SIGNATURE_TRACKS,
  TESTIMONIALS,
} from "@/data/agency";
import { HeroEntrance, Reveal } from "@/components/MotionPrimitives";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CaseStudyCard } from "@/components/WorkShowcase";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION (Dark #0A0D14 with subtle royal blue & amber glow) */}
      <section className="bg-hero-glow relative overflow-hidden border-b border-white/[0.08] pt-20 pb-16 text-white lg:pt-28 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-4xl">
            <HeroEntrance>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-blue-200">
                <Globe2 className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>United Kingdom &amp; United Arab Emirates Digital Partner</span>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.08}>
              <h1 className="display-tight mt-7 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.04]">
                Engineering Digital Success.
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.14}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                A full-service digital agency partnering with ambitious brands across the UK and UAE. We design, code, advertise, and set up global payment infrastructure built to scale.
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.2}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2563EB]"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-white/[0.09]"
                >
                  Request a Proposal
                </Link>
              </div>
            </HeroEntrance>
          </div>

          {/* Infinite Horizontal Platform Marquee */}
          <div className="mt-16 overflow-hidden border-y border-white/[0.08] py-5">
            <div className="animate-wws-marquee items-center">
              {[...MARQUEE_PLATFORMS, ...MARQUEE_PLATFORMS].map((platform, idx) => (
                <div
                  key={`${platform}-${idx}`}
                  className="flex items-center gap-8 pr-8 text-sm font-medium tracking-wide text-slate-300"
                >
                  <span className="whitespace-nowrap">{platform}</span>
                  <span className="h-1 w-1 rounded-full bg-[#2563EB]" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>

          {/* 4-Column Stat Strip */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-6 py-5"
              >
                <p className="display-tight text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. TWO-CARD SIGNATURE SPLIT ("0 to 1" vs "Scale to Infinity") */}
      <section className="border-b border-white/[0.08] bg-[#0A0D14] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
                Two Ways We Partner
              </p>
              <h2 className="display-tight mt-3 text-3xl font-bold text-white sm:text-4xl">
                Structured from launch sprint to compounding scale.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {SIGNATURE_TRACKS.map((track, idx) => (
              <Reveal key={track.id} delay={idx * 0.08}>
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.1] bg-[#101521]">
                  {/* Abstract Gradient Header */}
                  <div className={`${track.gradientClass} border-b border-white/[0.08] p-8 sm:p-10`}>
                    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-white uppercase">
                      {track.badge}
                    </span>
                    <h3 className="display-tight mt-4 text-3xl font-bold text-white">
                      {track.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-200/90">
                      {track.subtitle}
                    </p>
                  </div>

                  {/* Checklist & CTA */}
                  <div className="flex flex-1 flex-col justify-between p-8 sm:p-10">
                    <ul className="space-y-3.5">
                      {track.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-3 text-sm font-medium text-slate-200"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A]/40 text-blue-300">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 pt-4">
                      <Link
                        href={track.href}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A0D14] transition-all hover:bg-blue-50"
                      >
                        {track.ctaLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES QUICK OVERVIEW GRID (Light #FFFFFF) */}
      <section className="bg-white py-20 text-[#111827] lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                  Capabilities &amp; Transparent Pricing
                </p>
                <h2 className="display-tight mt-3 text-3xl font-bold text-[#111827] sm:text-5xl">
                  Seven disciplines engineered to work together.
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 self-start rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-6 py-3 text-sm font-semibold text-[#111827] transition hover:border-[#1E3A8A]/40 hover:bg-white md:self-auto"
              >
                Compare All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service, idx) => (
              <Reveal key={service.slug} delay={(idx % 3) * 0.06}>
                <div className="group flex h-full flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#1E3A8A]/40 hover:shadow-xl hover:shadow-slate-900/[0.05]">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1E3A8A]/10 text-[#1E3A8A] transition-colors group-hover:bg-[#1E3A8A] group-hover:text-white">
                        <ServiceIcon name={service.icon} className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-3 py-1 text-xs font-semibold text-[#111827]">
                        {service.priceDisplay}
                      </span>
                    </div>

                    <h3 className="display-tight mt-5 text-xl font-bold text-[#111827]">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#1E3A8A]">
                      {service.billingNote}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E5E7EB] pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] transition-colors hover:text-[#2563EB]"
                    >
                      View full scope
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE FRAMEWORK BAND (Dark #0A0D14 — WWS Growth System) */}
      <section className="bg-framework-glow border-y border-white/[0.08] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-blue-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>WWS Growth System</span>
              </div>
              <h2 className="display-tight mt-4 text-3xl font-bold text-white sm:text-5xl">
                Integrated delivery without fragmented vendor handoffs.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                Traditional agencies split UI, custom coding, paid ads, and payment rails across disconnected teams. Our sprint architecture ships production assets and live campaigns twice as fast.
              </p>
            </div>
          </Reveal>

          {/* Visual Comparison Bar */}
          <Reveal delay={0.08}>
            <div className="mt-12 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 sm:p-9">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-400">
                      Typical Multi-Vendor Agency
                    </span>
                    <span className="font-semibold text-slate-300">12 weeks</span>
                  </div>
                  <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-full rounded-full bg-slate-600/80" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-white">
                      Web Word Studio Sprint
                    </span>
                    <span className="font-semibold text-blue-300">4–6 weeks</span>
                  </div>
                  <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[45%] rounded-full bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#F97316]" />
                  </div>
                </div>
              </div>

              {/* 2 Highlight Stats */}
              <div className="mt-8 grid gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-2">
                {FRAMEWORK_HIGHLIGHTS.map((item) => (
                  <div key={item.value}>
                    <p className="display-tight text-3xl font-bold text-white sm:text-4xl">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Scrolling Dark Pill Ticker of Capabilities */}
          <div className="mt-10 overflow-hidden py-2">
            <div className="animate-wws-marquee items-center gap-3">
              {[...FRAMEWORK_TICKER_PILLS, ...FRAMEWORK_TICKER_PILLS].map(
                (pill, idx) => (
                  <span
                    key={`${pill}-${idx}`}
                    className="mr-3 inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs font-medium tracking-wide text-blue-200"
                  >
                    {pill}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CULTURE & PEOPLE SECTION (Light #FFFFFF) */}
      <section className="bg-white py-20 text-[#111827] lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Wide Framed Team Photo Placeholder + Story */}
            <Reveal className="lg:col-span-8">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-8 sm:p-10">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                    Culture &amp; Execution
                  </p>
                  <h2 className="display-tight mt-3 text-3xl font-bold text-[#111827] sm:text-4xl">
                    A partner built to last
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563]">
                    Web Word Studio is structured around senior technical craft, direct human accountability, and long-term commercial partnerships. Every landing page, ad campaign, and payment rail is executed by specialists who understand unit economics.
                  </p>
                </div>

                {/* Clean Framed Slot for Real Team Photography */}
                <div className="mt-8 flex aspect-[16/7] flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F3F4F6] p-6 text-center">
                  <Camera className="h-7 w-7 text-[#1E3A8A]" strokeWidth={1.5} />
                  <p className="mt-3 text-sm font-semibold text-[#111827]">
                    Agency Team &amp; Studio Workspace Photo Slot
                  </p>
                  <p className="mt-1 text-xs text-[#4B5563]">
                    Dedicated editorial container reserved for authentic Web Word Studio photography.
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
                  >
                    Get to know us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Side Card: UK & UAE Market Focus */}
            <Reveal delay={0.08} className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-[#F3F4F6] p-8 sm:p-9">
                <div>
                  <span className="inline-flex rounded-full bg-[#1E3A8A] px-3.5 py-1 text-xs font-semibold text-white">
                    Regional Corridors
                  </span>
                  <h3 className="display-tight mt-5 text-2xl font-bold text-[#111827]">
                    UK &amp; UAE Market Focus
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                    Built for high-expectations founders operating in London, Manchester, Dubai, and Abu Dhabi—where mobile speed, refined design, and compliant multi-currency checkouts determine conversion.
                  </p>
                </div>

                <div className="mt-8 space-y-3 border-t border-[#E5E7EB] pt-6">
                  <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
                    <p className="text-xs font-semibold text-[#1E3A8A] uppercase">
                      United Kingdom
                    </p>
                    <p className="mt-1 text-xs text-[#4B5563]">
                      Meta acquisition, Shopify/Next.js builds &amp; GBP/Stripe readiness
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
                    <p className="text-xs font-semibold text-[#1E3A8A] uppercase">
                      United Arab Emirates
                    </p>
                    <p className="mt-1 text-xs text-[#4B5563]">
                      High-trust digital branding, CRO &amp; cross-border seller infrastructure
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. WORK SHOWCASE PREVIEW (Light #FFFFFF) */}
      <section className="border-t border-[#E5E7EB] bg-white py-20 text-[#111827] lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                  Selected Work Templates
                </p>
                <h2 className="display-tight mt-3 text-3xl font-bold text-[#111827] sm:text-5xl">
                  Structured around measurable outcomes.
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 self-start rounded-full bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1E3A8A] md:self-auto"
              >
                View All Case Studies
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {CASE_STUDIES.slice(0, 3).map((study) => (
              <CaseStudyCard key={study.id} study={study} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS (Soft Gray #F3F4F6) */}
      <section className="border-t border-[#E5E7EB] bg-[#F3F4F6] py-20 text-[#111827] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                Client Feedback
              </p>
              <h2 className="display-tight mt-3 text-3xl font-bold text-[#111827] sm:text-4xl">
                Built for speed, clarity, and commercial return.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-8">
                  <div>
                    <p className="display-tight text-4xl font-bold text-[#1E3A8A]">
                      {item.stat}
                    </p>
                    <p className="mt-1 text-xs font-semibold tracking-wide text-[#4B5563] uppercase">
                      {item.statLabel}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-[#1F2937]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#E5E7EB] pt-4">
                    <p className="text-sm font-semibold text-[#111827]">
                      {item.clientPlaceholder}
                    </p>
                    <p className="mt-0.5 text-xs text-[#4B5563]">
                      {item.roleMarket}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLOSING CTA BAND (Dark #0A0D14) */}
      <section className="bg-closing-glow border-t border-white/[0.08] py-24 text-center text-white lg:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Reveal>
            <h2 className="display-tight text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Let&apos;s build the next big thing together
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-slate-300 sm:text-lg">
              Share your growth targets for the UK, UAE, or global markets and receive a tailored scope from our execution team.
            </p>
            <div className="mt-9">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A] px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-[#2563EB]"
              >
                Request a Proposal
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
