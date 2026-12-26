import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { LiveGlobalClocks } from "@/components/LiveGlobalClocks";
import { CONTACT_CONFIG } from "@/config/contact";
import { GLOBAL_HUBS } from "@/data/studio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Web World Studio at wws.webworldstudio@gmail.com or +92 316 5384848. Studio HQ in Wah Cantt, Pakistan with 24/7 remote coverage worldwide.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-[#0A0908] min-h-screen pt-32 sm:pt-40 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Real Contact & Location Info */}
        <div className="lg:col-span-5 space-y-9">
          <div className="space-y-4">
            <p className="micro-label text-[#EAE8E4]">Contact &amp; Inquiries</p>
            <h1
              className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-white"
              style={{ fontSize: "clamp(2.6rem, 5.5vw, 4.8rem)" }}
            >
              Let&apos;s build
              <br />
              what&apos;s next.
            </h1>
            <p className="text-base text-[#EAE8E4] leading-relaxed max-w-md">
              Share your launch goals, request a walkthrough, or connect with
              our Wah Cantt &amp; global desk. We respond promptly 24/7.
            </p>
          </div>

          <div className="space-y-4 pt-6 hairline-t text-sm">
            <p className="micro-label">Direct Contact</p>
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="flex items-center gap-3 font-display font-bold text-lg sm:text-xl text-white hover:text-[#EAE8E4] transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#EAE8E4] shrink-0" />
              <span>{CONTACT_CONFIG.email}</span>
            </a>
            <a
              href={`tel:${CONTACT_CONFIG.phoneRaw}`}
              className="flex items-center gap-3 font-mono text-sm text-[#EAE8E4] hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#EAE8E4] shrink-0" />
              <span>{CONTACT_CONFIG.phoneDisplay} (Phone &amp; WhatsApp)</span>
            </a>
            <div className="flex items-start gap-3 text-xs text-[#9E988F] pt-1 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#EAE8E4] shrink-0 mt-0.5" />
              <span>{CONTACT_CONFIG.address.full}</span>
            </div>
            <div className="flex items-start gap-3 text-xs text-[#9E988F] leading-relaxed">
              <Clock className="w-4 h-4 text-[#EAE8E4] shrink-0 mt-0.5" />
              <span>
                {CONTACT_CONFIG.hours.remote} • {CONTACT_CONFIG.hours.physical}
              </span>
            </div>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#EAE8E4] hover:text-white transition-colors"
              >
                <span>Open Multi-Service Quote (/quote)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="space-y-3 pt-6 hairline-t">
            <div className="flex items-center justify-between">
              <p className="micro-label">Live Studio Overlap</p>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9E988F]">
                24/7 Active
              </span>
            </div>
            <LiveGlobalClocks variant="compact" />
          </div>

          <div className="space-y-4 pt-6 hairline-t">
            <p className="micro-label">Markets &amp; Hubs</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {GLOBAL_HUBS.map((hub) => (
                <div
                  key={hub.city}
                  className="rounded-xl border border-white/10 bg-[#141311] p-4 space-y-1"
                >
                  <p className="text-sm font-semibold text-white">{hub.city}</p>
                  <p className="text-xs text-[#EAE8E4]">{hub.region}</p>
                  <p className="text-[11px] text-[#9E988F]">{hub.timezone}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-6 hairline-t">
            <p className="micro-label">Official Socials</p>
            <div className="flex flex-wrap gap-3">
              {CONTACT_CONFIG.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 bg-[#141311] hover:border-white px-4 py-1.5 text-xs text-white transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <Suspense
            fallback={
              <div className="rounded-lg border border-white/10 bg-[#141311] p-8 text-sm text-[#9E988F]">
                Loading contact form...
              </div>
            }
          >
            <ContactFormClient />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
