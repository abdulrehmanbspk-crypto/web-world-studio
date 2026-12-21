import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Globe2,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  CASE_STUDIES,
  OPERATING_COUNTRIES,
  PARTNERS,
  REGIONAL_HUBS,
} from "@/data/agency";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeading } from "@/components/SectionHeading";
import { LeanStrip, type StripItem } from "@/components/ui/lean-strip";

export const metadata: Metadata = {
  title: "About, Biggest Projects & Team",
  description:
    "Web World Studio is a 6-partner international software house and paid media agency serving US, Canada, Malaysia, Japan, Pakistan, and India—explore our biggest projects, specialist delivery pods, and Web3Forms intake.",
};

const ABOUT_HEADER_STRIP: StripItem[] = [
  ...CASE_STUDIES.map((cs) => ({
    src: cs.image,
    title: `${cs.id} • ${cs.title.split("—")[0].trim()}`,
    meta: cs.region,
    href: `/work#${cs.slug}`,
  })),
  ...PARTNERS.map((partner) => ({
    src: partner.image,
    title: `${partner.seat} • ${partner.hub}`,
    meta: partner.podTitle,
    href: "#team",
  })),
];

export default function AboutPage() {
  return (
    <div className="bg-white text-[#202124]">
      {/* Top Hanging WebGL Header Showcase */}
      <section className="border-b border-[#DADCE0] bg-[#F8F9FA]">
        <LeanStrip
          items={ABOUT_HEADER_STRIP}
          speed={0.5}
          drift={22}
          lean={36}
          wheel={false}
          tileWidth="clamp(12rem, 20vw, 18rem)"
          heights={[0.72, 1.04]}
          inset={16}
          className="min-h-[640px] w-full bg-[#F8F9FA] text-[#202124] md:min-h-[700px]"
        >
          <div className="mx-auto w-full max-w-7xl px-6 pb-14 pt-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#D2E3FC] bg-[#E8F0FE] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#1A73E8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1A73E8]" aria-hidden="true" />
                  About Web World Studio • Software House &amp; Media Agency
                </p>
                <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#202124] sm:text-5xl">
                  6-Partner International Team Delivering Across{" "}
                  <span className="text-[#1A73E8]">6 Global Markets.</span>
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5F6368]">
                  Uniting full-stack software engineers, Shopify architects, performance media buyers, China 1688 sourcing specialists, AI teams, and creative pods across {OPERATING_COUNTRIES.join(", ")}.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1A73E8] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1557B0]"
                  >
                    Biggest Projects
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                  <a
                    href="#team"
                    className="rounded-full border border-[#DADCE0] bg-white px-5 py-2.5 text-sm font-semibold text-[#202124] transition hover:border-[#1A73E8] hover:text-[#1A73E8]"
                  >
                    Partners &amp; Delivery Pods
                  </a>
                  <a
                    href="#contact"
                    className="rounded-full border border-[#DADCE0] bg-white px-5 py-2.5 text-sm font-semibold text-[#5F6368] transition hover:border-[#1A73E8] hover:text-[#1A73E8]"
                  >
                    Start a Project
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-4">
                <div className="card-google rounded-xl p-4">
                  <Users className="h-5 w-5 text-[#1A73E8]" strokeWidth={1.5} aria-hidden="true" />
                  <p className="mt-2 font-display text-2xl font-bold text-[#202124]">6 Partners</p>
                  <p className="text-xs text-[#5F6368]">12 Specialist Pods</p>
                </div>
                <div className="card-google rounded-xl p-4">
                  <Globe2 className="h-5 w-5 text-[#188038]" strokeWidth={1.5} aria-hidden="true" />
                  <p className="mt-2 font-display text-2xl font-bold text-[#188038]">6 Countries</p>
                  <p className="text-xs text-[#5F6368]">24/7 Operations</p>
                </div>
              </div>
            </div>
          </div>
        </LeanStrip>
      </section>

      {/* Biggest Flagship Projects */}
      <section id="projects" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Biggest Projects • Flagship Proof"
            title="Major Storefront, Software & Supply Chain Deployments"
            description="Four cornerstone builds demonstrating how our engineering, paid media, sourcing, and automation divisions operate in production."
          />
          <Link
            href="/work"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1A73E8] hover:underline"
          >
            Open Full Case Studies
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="card-google flex flex-col justify-between overflow-hidden rounded-2xl p-6"
            >
              <div>
                <div className="mb-5 overflow-hidden rounded-xl border border-[#DADCE0] bg-[#F8F9FA]">
                  <Image
                    src={study.image}
                    alt={`${study.id} — ${study.title}`}
                    width={1000}
                    height={1000}
                    className="h-auto w-full object-cover"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-[#D2E3FC] bg-[#E8F0FE] px-3 py-0.5 font-mono text-xs font-bold text-[#1A73E8]">
                    {study.id} • {study.region}
                  </span>
                  {study.liveUrl && (
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A73E8] hover:underline"
                    >
                      Live Site
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <h3 className="mt-3 text-xl font-bold text-[#202124]">{study.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                  {study.summary}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {study.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-lg border border-[#DADCE0] bg-[#F8F9FA] px-3 py-2.5"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5F6368]">
                        {metric.label}
                      </p>
                      <p className="mt-0.5 font-display text-sm font-bold text-[#1A73E8]">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E8EAED] pt-4">
                <span className="text-xs text-[#5F6368]">{study.division}</span>
                <Link
                  href={`/work#${study.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A73E8] hover:underline"
                >
                  Inspect Metrics
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Leadership Partners & Specialist Pods */}
      <section
        id="team"
        className="scroll-mt-24 border-t border-[#DADCE0] bg-[#F8F9FA]"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <SectionHeading
            eyebrow="Leadership & Global Delivery Pods"
            title="Six Managing Partners & Dedicated Specialist Teams"
            description="Every client project is backed by a named division Partner plus trained specialists across software engineering, paid media buying, 1688 sourcing, AI automation, VA ops, and creative production."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PARTNERS.map((partner) => (
              <div
                key={partner.seat}
                className="card-google flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D2E3FC] bg-[#E8F0FE] font-display text-sm font-bold text-[#1A73E8]">
                      {partner.initials}
                    </span>
                    <span className="rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3 py-1 text-xs font-medium text-[#5F6368]">
                      {partner.hub}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#1A73E8]">
                    {partner.seat} • {partner.divisionScope}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#202124]">
                    {partner.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                    {partner.focus}
                  </p>

                  <div className="mt-5 rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-4">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1A73E8]">
                      {partner.podTitle}
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {partner.teamRoles.map((roleItem) => (
                        <li
                          key={roleItem}
                          className="flex items-center gap-2 text-xs text-[#202124]"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#188038]"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>{roleItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REGIONAL_HUBS.map((hub) => (
              <div key={hub.code} className="card-google rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#202124]">{hub.country}</h3>
                  <span className="rounded-md border border-[#D2E3FC] bg-[#E8F0FE] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#1A73E8]">
                    {hub.code} • {hub.timezone}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#5F6368]">
                  {hub.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-24 border-t border-[#DADCE0] bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Start a Project"
              title="Book a Strategy Call or Scope Your Build"
              description="Select any of our 12 specialized divisions—starting with Performance Media Buying and Full-Stack Coding—share your budget, and receive a partner plan within 24 hours."
            />

            <div className="mt-8 space-y-4">
              <div className="card-google rounded-xl p-5">
                <div className="flex items-center gap-3 text-sm font-semibold text-[#202124]">
                  <Clock className="h-4 w-4 text-[#1A73E8]" strokeWidth={1.5} aria-hidden="true" />
                  <span>24/7 Multi-Timezone Response</span>
                </div>
                <p className="mt-2 text-sm text-[#5F6368]">
                  Continuous partner coverage across North America, Asia-Pacific, and South Asia.
                </p>
              </div>
              <div className="card-google rounded-xl p-5">
                <div className="flex items-center gap-3 text-sm font-semibold text-[#202124]">
                  <ShieldCheck className="h-4 w-4 text-[#188038]" strokeWidth={1.5} aria-hidden="true" />
                  <span>25% Below Market Guarantee</span>
                </div>
                <p className="mt-2 text-sm text-[#5F6368]">
                  Transparent software-house and agency pricing with zero hidden middleman fees.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="card-google rounded-2xl p-8 text-sm text-[#5F6368]">
                  Loading Web3Forms intake...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
