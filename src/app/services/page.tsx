import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ENGAGEMENT_STEPS,
  GLOBAL_SERVICE_FAQS,
  SERVICES_DATA,
} from "@/data/services";
import { Reveal } from "@/components/MotionPrimitives";
import { ServicesHubClient } from "@/components/services/ServicesHubClient";
import { FaqAccordion } from "@/components/services/FaqAccordion";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Explore transparent scopes from Web Word Studio across Meta Ads Management, Landing Page Optimization, UI/UX Design, Custom Coding, Media Buying, Email Marketing, and International Payment Gateways.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* 1. Dark Hero + Filter Pills & 2. Interactive Services Grid (#FFFFFF) */}
      <ServicesHubClient />

      {/* 3. Side-by-Side Comparison Strip (#F3F4F6) */}
      <section
        id="comparison"
        className="scroll-mt-20 border-t border-[#E5E7EB] bg-[#F3F4F6] py-20 text-[#111827] lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                Side-by-Side Comparison
              </p>
              <h2 className="display-tight mt-3 text-3xl font-bold text-[#111827] sm:text-4xl">
                Compare pricing, model, and delivery timeline.
              </h2>
              <p className="mt-2.5 text-base text-[#4B5563]">
                Scan every Web Word Studio capability in one place before selecting a fixed scope, monthly retainer, or custom proposal.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-10 overflow-x-auto rounded-3xl border border-[#E5E7EB] bg-white shadow-sm">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <caption className="sr-only">
                  Comparison of Web Word Studio services across pricing, model, typical timeline, and next actions.
                </caption>
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold tracking-wider text-[#4B5563] uppercase">
                    <th scope="col" className="px-6 py-4">
                      Service
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Pricing
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Model
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Typical Timeline
                    </th>
                    <th scope="col" className="px-6 py-4 text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-sm">
                  {SERVICES_DATA.map((service) => (
                    <tr
                      key={service.slug}
                      className="transition-colors hover:bg-[#F9FAFB]"
                    >
                      <td className="px-6 py-5">
                        <Link
                          href={`/services/${service.slug}`}
                          className="font-semibold text-[#111827] transition-colors hover:text-[#1E3A8A]"
                        >
                          {service.title}
                        </Link>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap">
                        <span className="font-semibold text-[#1E3A8A]">
                          {service.priceDisplay}
                        </span>
                        <span className="block text-xs text-[#4B5563]">
                          {service.billingNote}
                        </span>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap">
                        <span className="inline-flex rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-3 py-1 text-xs font-semibold text-[#111827]">
                          {service.categoryLabel}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-[#4B5563]">
                        {service.timeline}
                      </td>
                      <td className="px-6 py-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-3">
                          <Link
                            href={`/services/${service.slug}`}
                            className="text-xs font-semibold text-[#4B5563] underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:text-[#111827]"
                          >
                            Details
                          </Link>
                          <Link
                            href={`/quote?service=${service.slug}`}
                            className="inline-flex items-center gap-1 rounded-full bg-[#1E3A8A] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                          >
                            Quote
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. How Engagements Work (Dark #0A0D14) */}
      <section className="bg-framework-glow border-y border-white/[0.08] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
                How Engagements Work
              </p>
              <h2 className="display-tight mt-3 text-3xl font-bold text-white sm:text-4xl">
                Three clear stages from intake to scale.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <div className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-white/[0.03] p-8">
                  <span className="display-tight inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1E3A8A] text-sm font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="display-tight mt-6 text-2xl font-bold text-white">
                    {item.step} {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Global Services FAQ Accordion (#FFFFFF) */}
      <section className="bg-white py-20 text-[#111827] lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                Frequently Asked Questions
              </p>
              <h2 className="display-tight mt-3 text-3xl font-bold text-[#111827] sm:text-4xl">
                Straight answers on pricing, markets, and process.
              </h2>
              <p className="mt-3 text-base text-[#4B5563]">
                Everything you need to know before submitting your brief through our proposal desk.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <FaqAccordion items={GLOBAL_SERVICE_FAQS} />
          </Reveal>
        </div>
      </section>

      {/* 6. Closing CTA Band (Dark #0A0D14) */}
      <section className="bg-closing-glow border-t border-white/[0.08] py-20 text-center text-white lg:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <Reveal>
            <h2 className="display-tight text-3xl font-bold text-white sm:text-5xl">
              Not sure which scope fits your brand?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Share your current site, target markets, and goals via our proposal intake form. We will recommend the cleanest starting path.
            </p>
            <div className="mt-9">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A] px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-[#2563EB]"
              >
                Request a Custom Proposal
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
