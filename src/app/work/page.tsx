import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WorkShowcase } from "@/components/WorkShowcase";
import { WorkCaseStack } from "@/components/WorkCaseStack";

export const metadata: Metadata = {
  title: "Case Studies & Work",
  description:
    "Explore Web Word Studio case study templates across Paid Ads, UI/UX Design, Custom Development, and International Payment infrastructure.",
};

export default function WorkPage() {
  return (
    <div className="flex flex-col">
      {/* Dark Header */}
      <section className="bg-hero-glow border-b border-white/[0.08] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
              Portfolio &amp; Case Studies
            </p>
            <h1 className="display-tight mt-3 text-4xl font-bold text-white sm:text-6xl">
              Built for conversion, speed, and cross-border scale.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Filter our case study templates across paid acquisition, product UI/UX, custom web engineering, and global payment setup for UK and UAE brands.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 3D Stacked Case & Service Drawer — Soft Gray #F3F4F6 */}
      <section className="border-b border-[#E5E7EB] bg-[#F3F4F6]">
        <WorkCaseStack />
      </section>

      {/* Filterable Work Grid — Light Canvas */}
      <section id="case-grid" className="scroll-mt-20 bg-white py-20 text-[#111827] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <WorkShowcase />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-closing-glow border-t border-white/[0.08] py-20 text-center text-white lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="display-tight text-3xl font-bold text-white sm:text-5xl">
            Ready to scope your next build or campaign?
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
