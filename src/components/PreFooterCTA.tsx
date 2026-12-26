"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { StudioMark } from "@/components/StudioLogo";
import { CONTACT_CONFIG } from "@/config/contact";

export function PreFooterCTA() {
  return (
    <section className="bg-[#191715] hairline-t py-28 sm:py-36 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 text-center space-y-8">
        <div className="flex justify-center">
          <StudioMark size={52} className="text-white" />
        </div>
        <p className="micro-label text-[var(--accent)]">Start A Conversation</p>

        <h2
          className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-white max-w-4xl mx-auto"
          style={{ fontSize: "clamp(2.6rem, 6.8vw, 6rem)" }}
        >
          Let&apos;s build what&apos;s possible together.
        </h2>

        <p className="text-base sm:text-lg text-[#EAE8E4]/80 max-w-xl mx-auto leading-relaxed">
          Order fixed-price sprints directly in your cart, request a tailored
          multi-service quote, or schedule a discovery call across US, UK, GCC,
          and Pakistan time zones.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white px-8 py-4 text-sm font-bold uppercase tracking-[0.1em] transition-colors"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 hover:border-white px-7 py-4 text-sm font-semibold text-white transition-colors"
          >
            Get a Custom Quote
          </Link>
        </div>

        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#9E988F]">
          100% IP Ownership • 50/50 Milestones • 24/7 Remote Coverage
        </p>

        <div className="pt-2">
          <a
            href={`mailto:${CONTACT_CONFIG.email}`}
            className="inline-flex items-center gap-2 text-sm text-[#9E988F] hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>{CONTACT_CONFIG.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
