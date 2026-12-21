import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Layers,
  TrendingUp,
} from "lucide-react";
import {
  CASE_STUDIES,
  OPERATING_COUNTRIES,
  PROCESS_STEPS,
  SERVICE_DIVISIONS,
  TOTAL_SUB_SERVICES,
  TRUST_BAR_ITEMS,
} from "@/data/agency";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceIcon } from "@/components/ServiceIcon";
import { LeanStrip, type StripItem } from "@/components/ui/lean-strip";

const HOME_STRIP_ITEMS: StripItem[] = [
  ...CASE_STUDIES.map((cs) => ({
    src: cs.image,
    title: `${cs.id} • ${cs.title.split("—")[0].trim()}`,
    meta: cs.region,
    href: `/work#${cs.slug}`,
  })),
  ...SERVICE_DIVISIONS.filter((d) => Boolean(d.image))
    .slice(0, 4)
    .map((div) => ({
      src: div.image!,
      title: `${div.number}. ${div.shortTitle}`,
      meta: `${div.subServices.length} Capabilities`,
      href: `/services?category=${div.id}`,
    })),
];

export default function HomePage() {
  const featuredDivisions = SERVICE_DIVISIONS.filter(
    (division) => division.featuredOnHome
  );

  return (
    <div className="bg-white text-[#202124]">
      {/* Google Software-House Hero */}
      <section className="relative overflow-hidden border-b border-[#DADCE0] bg-[#F8F9FA]">
        <div
          className="bg-google-grid pointer-events-none absolute inset-0 opacity-70"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D2E3FC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1A73E8] shadow-2xs">
              <span
                className="h-2 w-2 rounded-full bg-[#188038]"
                aria-hidden="true"
              />
              <span>{OPERATING_COUNTRIES.join(" • ")}</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#202124] sm:text-5xl lg:text-[3.5rem]">
              Global E-Commerce, Software &amp; Growth—
              <span className="text-[#1A73E8]">Engineered.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5F6368] sm:text-lg md:text-xl">
              Led by <strong className="font-semibold text-[#202124]">Performance Media Buying</strong> and <strong className="font-semibold text-[#202124]">Full-Stack Web &amp; Shopify Engineering</strong>—12 software-house divisions delivering paid ads, custom coding, AI automation, and China sourcing at 25% below market rates.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#1A73E8] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1557B0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A73E8]"
              >
                Book Strategy Call
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-3.5 text-sm font-semibold text-[#202124] transition hover:border-[#1A73E8] hover:text-[#1A73E8]"
              >
                Explore 120+ Services
              </Link>
            </div>
          </div>

          {/* Google Cloud Console-Style Top Stack Card */}
          <div className="lg:col-span-5">
            <div className="card-google rounded-2xl p-6">
              <div className="flex items-center justify-between border-b border-[#E8EAED] pb-4">
                <div className="flex items-center gap-2.5">
                  <Cpu className="h-5 w-5 text-[#1A73E8]" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-display text-sm font-bold text-[#202124]">
                    Software House &amp; Paid Media Stack
                  </span>
                </div>
                <span className="rounded-full bg-[#E6F4EA] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#188038]">
                  25% BELOW MARKET
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    layer: "01 • Performance Media Buying & Paid Ads",
                    spec: "Meta, Google Search/PMax, TikTok, YouTube, LinkedIn & Amazon PPC",
                    icon: TrendingUp,
                    href: "/services?category=digital-marketing",
                  },
                  {
                    layer: "02 • Web Development, Shopify & Full-Stack Code",
                    spec: "Next.js, React, TypeScript, Node.js, Shopify Liquid/Hydrogen & WP",
                    icon: Code2,
                    href: "/services?category=web-development",
                  },
                  {
                    layer: "03 • SaaS, AI Agents & China 1688 Supply Chain",
                    spec: "Custom Software, Mobile Apps, WhatsApp AI, OEM/ODM & Global DDP",
                    icon: Layers,
                    href: "/services?category=software-app-development",
                  },
                ].map((node) => (
                  <Link
                    key={node.layer}
                    href={node.href}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-3.5 transition hover:border-[#1A73E8] hover:bg-[#E8F0FE]/40"
                  >
                    <div className="flex items-start gap-3">
                      <node.icon
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1A73E8]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-bold text-[#202124] group-hover:text-[#1A73E8]">
                          {node.layer}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5F6368]">{node.spec}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5F6368] group-hover:text-[#1A73E8]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E8EAED] pt-4 text-xs text-[#5F6368]">
                <span className="font-medium">
                  {TOTAL_SUB_SERVICES} Specialized Capabilities
                </span>
                <Link
                  href="/pricing"
                  className="font-semibold text-[#1A73E8] hover:underline"
                >
                  Compare Rates →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section aria-label="Agency trust metrics" className="border-b border-[#DADCE0] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#E8EAED] px-6 sm:divide-y-0 md:grid-cols-4 md:divide-x">
          {TRUST_BAR_ITEMS.map((item) => (
            <div key={item.label} className="px-4 py-6 text-center md:px-6">
              <p className="font-display text-lg font-bold text-[#1A73E8] sm:text-xl">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-[#5F6368]">{item.sublabel}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured 6-Card Overview Grid (Media Buying & Coding on Top) */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Top Divisions • Media Buying & Engineering"
            title="Full-Stack Coding, Paid Ads & Commerce Scale"
            description={`Explore our top six divisions—led by Performance Media Buying and Custom Web/Shopify Coding—across ${SERVICE_DIVISIONS.length} total divisions and ${TOTAL_SUB_SERVICES} capabilities.`}
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2 text-sm font-semibold text-[#1A73E8] transition hover:border-[#1A73E8]"
          >
            View All 12 Divisions
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredDivisions.map((division) => (
            <Link
              key={division.id}
              href={`/services?category=${division.id}`}
              className="card-google group flex flex-col justify-between overflow-hidden rounded-2xl p-6"
            >
              <div>
                {division.image && (
                  <div className="mb-5 overflow-hidden rounded-xl border border-[#DADCE0] bg-[#F8F9FA]">
                    <Image
                      src={division.image}
                      alt={`${division.title} — Web World Studio`}
                      width={1200}
                      height={810}
                      className="h-auto w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D2E3FC] bg-[#E8F0FE]">
                    <ServiceIcon name={division.icon} className="h-5 w-5 text-[#1A73E8]" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#5F6368]">
                    /{division.number}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#202124] transition group-hover:text-[#1A73E8]">
                  {division.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                  {division.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {division.subServices.slice(0, 4).map((sub) => (
                    <span
                      key={sub}
                      className="rounded-md border border-[#DADCE0] bg-[#F8F9FA] px-2.5 py-0.5 text-[11px] font-medium text-[#5F6368]"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E8EAED] pt-4 text-xs">
                <span className="font-medium text-[#5F6368]">
                  {division.subServices.length} Services
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#1A73E8]">
                  Explore Division
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Mid-Page WebGL LeanStrip */}
      <section aria-label="Flagship projects and divisions showcase" className="border-y border-[#DADCE0] bg-[#F8F9FA]">
        <LeanStrip
          items={HOME_STRIP_ITEMS}
          speed={0.55}
          drift={20}
          lean={34}
          wheel={false}
          tileWidth="clamp(13.5rem, 23vw, 20.5rem)"
          heights={[0.76, 1.08]}
          inset={20}
          className="min-h-[540px] w-full bg-[#F8F9FA] text-[#202124] md:min-h-[600px]"
        >
          <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-6 pb-12 pt-10 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#D2E3FC] bg-[#E8F0FE] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#1A73E8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1A73E8]" aria-hidden="true" />
                Live Production Wall • Drag or Scroll
              </p>
              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202124] md:text-4xl">
                Flagship Builds &amp; Top Divisions in Motion
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 py-2.5 text-sm font-semibold text-[#202124] shadow-2xs transition hover:border-[#1A73E8] hover:text-[#1A73E8]"
            >
              Inspect Case Studies CS-01–CS-04
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </LeanStrip>
      </section>

      {/* 5-Step Process */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <SectionHeading
          eyebrow="Execution Pipeline"
          title="Five-Step Delivery: Discover to Scale"
          description="Every paid acquisition campaign, custom software build, Shopify storefront, and China sourcing pipeline follows our five-stage engineering methodology."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.num}
              className="card-google flex flex-col justify-between rounded-xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-[#1A73E8]">
                    {step.num}.
                  </span>
                  {index < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-[#DADCE0] md:block"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#202124]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5F6368]">
                  {step.desc}
                </p>
              </div>
              <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-[#E8EAED]">
                <div
                  className="h-1 rounded-full bg-[#1A73E8]"
                  style={{ width: `${(index + 1) * 20}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Enterprise CTA */}
      <section className="border-t border-[#DADCE0] bg-[#F8F9FA]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A73E8]">
              Software House &amp; Media Agency
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#202124] md:text-4xl">
              Deploy Paid Ads &amp; Custom Engineering at 25% Below Market Rates.
            </h2>
            <p className="mt-3 text-base text-[#5F6368]">
              Compare our transparent rate table or send your project brief directly to our 6-partner team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/pricing"
              className="rounded-full border border-[#DADCE0] bg-white px-6 py-3.5 text-sm font-semibold text-[#202124] transition hover:border-[#1A73E8] hover:text-[#1A73E8]"
            >
              View Pricing Table
            </Link>
            <Link
              href="/about#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1A73E8] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1557B0]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
