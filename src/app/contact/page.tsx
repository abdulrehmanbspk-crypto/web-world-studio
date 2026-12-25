import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { BRAND, GLOBAL_HUBS } from "@/data/studio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Web World Studio across UK, UAE, US, and Pakistan. Book a strategy call or send your Launch Price quote cart.",
};

export default function ContactPage() {
  return (
    <div className="bg-black min-h-screen pt-32 sm:pt-40 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left info */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
            <p className="micro-label text-[#60A5FA]">Start a Project</p>
            <h1
              className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-white"
              style={{ fontSize: "clamp(2.6rem, 5.5vw, 4.8rem)" }}
            >
              Let&apos;s build
              <br />
              what&apos;s next.
            </h1>
            <p className="text-base text-[#D1D1D6] leading-relaxed max-w-md">
              Share your launch goals, attach services from our PKR / USD
              catalog, or ask a quick technical question. Expect a direct reply
              within 1 business day.
            </p>
          </div>

          <div className="space-y-4 pt-6 hairline-t">
            <p className="micro-label">Direct Desk</p>
            <a
              href={`mailto:${BRAND.email}`}
              className="group inline-flex items-center gap-3 font-display font-bold text-xl sm:text-2xl text-white hover:text-[#60A5FA] transition-colors"
            >
              <Mail className="w-5 h-5 text-[#3B82F6]" />
              <span>{BRAND.email}</span>
            </a>
            <div className="pt-2">
              <Link
                href="/services#quote-builder"
                className="inline-flex items-center gap-1.5 text-sm text-[#60A5FA] hover:text-white transition-colors"
              >
                <span>Need pricing &amp; tailored prep guidance first?</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-4 pt-6 hairline-t">
            <p className="micro-label">Global Hubs</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {GLOBAL_HUBS.map((hub) => (
                <div
                  key={hub.city}
                  className="rounded-xl border border-white/10 bg-[#0B0B0D] p-4 space-y-1"
                >
                  <p className="text-sm font-semibold text-white">{hub.city}</p>
                  <p className="text-xs text-[#60A5FA]">{hub.region}</p>
                  <p className="text-[11px] text-[#8E8E93]">{hub.timezone}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right form */}
        <div className="lg:col-span-7">
          <ContactFormClient />
        </div>
      </div>
    </div>
  );
}
