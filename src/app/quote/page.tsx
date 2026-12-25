import { Suspense } from "react";
import type { Metadata } from "next";
import { CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { ProposalForm } from "@/components/ProposalForm";

export const metadata: Metadata = {
  title: "Request a Proposal",
  description:
    "Submit your project brief to Web Word Studio for fixed-scope web engineering, UI/UX, Meta Ads management, or international payment infrastructure.",
};

const NEXT_STEPS = [
  {
    step: "01",
    title: "Scope Review",
    desc: "Our lead web developer and media buyer review your current site, funnel goals, or payment requirements.",
  },
  {
    step: "02",
    title: "Proposal & Timeline",
    desc: "Receive a clear milestone plan with exact fixed pricing or tailored retainer structure within 24 business hours.",
  },
  {
    step: "03",
    title: "Kickoff Sprint",
    desc: "Align directly with your assigned specialist team and launch into structured weekly execution.",
  },
] as const;

export default function QuotePage() {
  return (
    <section className="bg-hero-glow min-h-[calc(100vh-4rem)] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Side: Dark #0A0D14 Next Steps Explanation */}
          <div className="text-white lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-blue-200">
              <Globe2 className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>UK &amp; UAE Proposal Desk</span>
            </div>

            <h1 className="display-tight mt-6 text-4xl font-bold text-white sm:text-5xl">
              Request a tailored project proposal.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Every project starts with a structured scoping brief. Tell us what you are launching or scaling and our team will prepare your roadmap.
            </p>

            <div className="mt-10 space-y-6">
              {NEXT_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5"
                >
                  <span className="display-tight flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1E3A8A] text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-white">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4 border-t border-white/[0.08] pt-6 text-xs text-slate-300">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-400" />
                Transparent Fixed &amp; Retainer Scopes
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-blue-400" />
                100% Human Team Delivery
              </span>
            </div>
          </div>

          {/* Right Side: White Proposal Intake Card */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-[#E5E7EB] bg-white p-10 text-sm text-[#4B5563]">
                  Loading proposal intake form...
                </div>
              }
            >
              <ProposalForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
