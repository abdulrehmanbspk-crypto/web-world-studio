import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
} from "lucide-react";
import {
  SERVICES_DATA,
  getRelatedServices,
  getServiceBySlug,
} from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Reveal } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/services/FaqAccordion";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} (${service.priceDisplay})`,
    description: service.summary,
    openGraph: {
      title: `${service.title} | Web Word Studio`,
      description: service.tagline,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service);
  const processGridCols =
    service.processSteps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <div className="flex flex-col">
      {/* 1. Dark Hero (#0A0D14 with service accent glow) */}
      <section
        className="border-b border-white/[0.08] py-16 text-white lg:py-24"
        style={{ backgroundImage: service.accentGradient }}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300"
          >
            <Link
              href="/services"
              className="transition-colors hover:text-white"
            >
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span className="text-white">{service.title}</span>
          </nav>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                  <ServiceIcon name={service.icon} className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold tracking-wider text-blue-200 uppercase">
                  {service.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-medium text-slate-200">
                  <Clock className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                  {service.timeline}
                </span>
              </div>

              <h1 className="display-tight mt-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
                {service.tagline}
              </p>
            </div>

            {/* Pricing & Primary CTA Card */}
            <div className="rounded-3xl border border-white/15 bg-[#0A0D14]/70 p-6 backdrop-blur-md sm:p-7 lg:col-span-4">
              <p className="text-xs font-semibold tracking-widest text-blue-300 uppercase">
                Transparent Pricing
              </p>
              <p className="display-tight mt-2 text-3xl font-bold text-white sm:text-4xl">
                {service.priceDisplay}
              </p>
              <p className="mt-1 text-sm text-slate-300">{service.billingNote}</p>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href={`/quote?service=${service.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E3A8A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
                >
                  Start This Service
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#whats-included"
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-6 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.08] hover:text-white"
                >
                  See What&apos;s Included
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview & Ideal For (#FFFFFF) */}
      <section className="bg-white py-20 text-[#111827] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                Overview &amp; Fit
              </p>
              <h2 className="display-tight mt-3 text-3xl font-bold text-[#111827] sm:text-4xl">
                Who this scope is engineered for.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
                {service.overview}
              </p>

              <div className="mt-8 rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-7">
                <h3 className="text-xs font-semibold tracking-widest text-[#111827] uppercase">
                  Ideal For
                </h3>
                <p className="mt-2 text-sm font-medium text-[#1F2937]">
                  {service.idealFor}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {service.idealForBullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#4B5563]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Clean Framed Real-Media Placeholder Slot */}
            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-3xl border border-dashed border-[#CBD5E1] bg-[#F3F4F6] p-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-white text-[#1E3A8A] shadow-sm">
                  <Camera className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm font-semibold text-[#111827]">
                  {service.mediaSlotLabel}
                </p>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#4B5563]">
                  {service.mediaSlotHint}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. What's Included (#F3F4F6) */}
      <section
        id="whats-included"
        className="scroll-mt-20 border-t border-[#E5E7EB] bg-[#F3F4F6] py-20 text-[#111827] lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                What&apos;s Included
              </p>
              <h2 className="display-tight mt-3 text-3xl font-bold text-[#111827] sm:text-4xl">
                Deliverables covered under this scope.
              </h2>
              <p className="mt-2.5 text-base text-[#4B5563]">
                Every engagement follows a clear checklist with transparent handoff criteria.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {service.deliverables.map((item, idx) => (
              <Reveal key={item} delay={(idx % 2) * 0.05}>
                <div className="flex h-full items-start gap-3.5 rounded-2xl border border-[#E5E7EB] bg-white p-5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium leading-relaxed text-[#1F2937] sm:text-[15px]">
                    {item}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 3–4 Step Process Band (Dark #0A0D14) */}
      <section className="bg-framework-glow border-y border-white/[0.08] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
                Execution Process
              </p>
              <h2 className="display-tight mt-3 text-3xl font-bold text-white sm:text-4xl">
                How we deliver {service.shortTitle}.
              </h2>
            </div>
          </Reveal>

          <div className={`mt-12 grid gap-6 md:grid-cols-2 ${processGridCols}`}>
            {service.processSteps.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7">
                  <span className="display-tight inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E3A8A] text-xs font-bold text-white">
                    {step.step}
                  </span>
                  <h3 className="display-tight mt-5 text-xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Service-Specific FAQs (#FFFFFF) */}
      <section className="bg-white py-20 text-[#111827] lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                Service FAQs
              </p>
              <h2 className="display-tight mt-3 text-3xl font-bold text-[#111827] sm:text-4xl">
                Common questions about {service.shortTitle}.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <FaqAccordion items={service.faqs} />
          </Reveal>
        </div>
      </section>

      {/* 6. Related Services Strip (#F3F4F6) */}
      <section className="border-t border-[#E5E7EB] bg-[#F3F4F6] py-20 text-[#111827] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                  Complementary Services
                </p>
                <h2 className="display-tight mt-2 text-3xl font-bold text-[#111827]">
                  Pairs well with {service.shortTitle}.
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] transition-colors hover:text-[#2563EB]"
              >
                View all 7 services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((rel) => (
              <article
                key={rel.slug}
                className="flex h-full flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-7 transition-all hover:border-[#1E3A8A]/40 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A]">
                      <ServiceIcon name={rel.icon} className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-3 py-1 text-xs font-semibold text-[#111827]">
                      {rel.priceDisplay}
                    </span>
                  </div>
                  <h3 className="display-tight mt-4 text-xl font-bold text-[#111827]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4B5563]">
                    {rel.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#E5E7EB] pt-5">
                  <Link
                    href={`/services/${rel.slug}`}
                    className="inline-flex flex-1 items-center justify-center rounded-full border border-[#E5E7EB] px-4 py-2 text-xs font-semibold text-[#111827] transition hover:border-[#1E3A8A]/40 hover:bg-[#F3F4F6]"
                  >
                    View Details
                  </Link>
                  <Link
                    href={`/quote?service=${rel.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                  >
                    Request Quote
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Closing CTA Band (Dark #0A0D14) */}
      <section className="bg-closing-glow border-t border-white/[0.08] py-20 text-center text-white lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest text-blue-300 uppercase">
              {service.priceDisplay} &middot; {service.billingNote}
            </p>
            <h2 className="display-tight mt-3 text-3xl font-bold text-white sm:text-5xl">
              Ready to launch {service.shortTitle}?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Start your brief with {service.title} pre-selected in our proposal intake form.
            </p>
            <div className="mt-8">
              <Link
                href={`/quote?service=${service.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A] px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-[#2563EB]"
              >
                Start This Service
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sticky Action Bar (parks cleanly above Footer) */}
      <div className="sticky bottom-0 z-30 border-t border-white/10 bg-[#0A0D14]/92 text-white backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 lg:px-8">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {service.shortTitle}
            </p>
            <p className="truncate text-xs text-slate-300">
              {service.priceDisplay} &middot; {service.billingNote}
            </p>
          </div>
          <Link
            href={`/quote?service=${service.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1E3A8A] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2563EB] sm:text-sm"
          >
            Start This Service
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
