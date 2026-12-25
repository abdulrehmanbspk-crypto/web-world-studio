import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, UserCheck } from "lucide-react";
import { ABOUT_CAPABILITIES, TEAM_ROLES } from "@/data/agency";
import { Reveal } from "@/components/MotionPrimitives";
import AboutSection3 from "@/components/ui/about-section";

export const metadata: Metadata = {
  title: "About Web Word Studio",
  description:
    "Meet the human team behind Web Word Studio—a full-service digital agency serving ambitious brands across the UK and UAE.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Dark Hero */}
      <section className="bg-hero-glow border-b border-white/[0.08] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
              About Web Word Studio
            </p>
            <h1 className="display-tight mt-3 text-4xl font-bold text-white sm:text-6xl">
              Human specialists aligned around measurable commercial growth.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              We founded Web Word Studio to bridge the gap between clean software engineering, high-converting design, disciplined media buying, and compliant international payment rails.
            </p>
          </div>
        </div>
      </section>

      {/* Signature Inverted-Cutout About Showcase (Light #FFFFFF) */}
      <AboutSection3 />

      {/* Core Capabilities & UK/UAE Focus (Soft Gray #F3F4F6) */}
      <section id="markets" className="scroll-mt-20 border-y border-[#E5E7EB] bg-[#F3F4F6] py-20 text-[#111827] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E5E7EB] bg-[#0A0D14] p-8 text-white sm:p-10">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1E3A8A] text-white">
                  <Globe2 className="h-5 w-5" />
                </div>
                <h2 className="display-tight mt-5 text-3xl font-bold text-white">
                  UK &amp; UAE Market Focus
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  We partner closely with growth-focused brands operating in the United Kingdom and the United Arab Emirates—tailoring UX expectations, currency checkout flows, and Meta acquisition strategies for competitive regional buyers.
                </p>
                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-slate-200">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />
                    Direct senior specialist communication
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />
                    Transparent fixed &amp; retainer pricing
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {ABOUT_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-3xl border border-[#E5E7EB] bg-white p-6"
                >
                  <h3 className="display-tight text-lg font-bold text-[#111827]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Role-Based Team Cards (No invented employee names) — Light #FFFFFF */}
      <section className="bg-white py-20 text-[#111827] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                Core Roles
              </p>
              <h2 className="display-tight mt-3 text-3xl font-bold text-[#111827] sm:text-4xl">
                100% human execution across every sprint.
              </h2>
              <p className="mt-3 text-base text-[#4B5563]">
                Your projects are delivered directly by the specialists responsible for code quality, campaign ROAS, and client onboarding.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {TEAM_ROLES.map((member) => (
              <article
                key={member.code}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white"
              >
                <div>
                  <div className="flex aspect-[16/10] flex-col items-center justify-center border-b border-[#E5E7EB] bg-[#F3F4F6] p-6 text-center">
                    <UserCheck className="h-7 w-7 text-[#1E3A8A]" strokeWidth={1.5} />
                    <p className="mt-3 text-xs font-medium text-[#4B5563]">
                      {member.slotLabel}
                    </p>
                  </div>

                  <div className="p-7">
                    <span className="text-xs font-semibold text-[#1E3A8A] uppercase">
                      Role {member.code} &middot; {member.focus}
                    </span>
                    <h3 className="display-tight mt-2 text-xl font-bold text-[#111827]">
                      {member.roleTitle}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {member.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#4B5563]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-closing-glow border-t border-white/[0.08] py-20 text-center text-white lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="display-tight text-3xl font-bold text-white sm:text-5xl">
            Let&apos;s build the next big thing together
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
