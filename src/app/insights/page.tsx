import type { Metadata } from "next";
import { InsightsSection } from "@/components/InsightsSection";
import { PreFooterCTA } from "@/components/PreFooterCTA";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives from Web World Studio on performance media buying, Next.js web speed, Shopify conversion architecture, and cross-border commerce.",
  alternates: {
    canonical: "/insights",
  },
};

export default function InsightsPage() {
  return (
    <div className="bg-[#0A0908] min-h-screen">
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-5">
          <p className="micro-label text-[#EAE8E4]">Insights / Perspectives</p>
          <h1
            className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-white max-w-4xl"
            style={{ fontSize: "clamp(2.8rem, 6.8vw, 6rem)" }}
          >
            Playbooks built from
            <br />
            shipping live work.
          </h1>
          <p className="text-base sm:text-lg text-[#EAE8E4] max-w-2xl leading-relaxed">
            Practical essays on unifying custom code, conversion UX,
            server-side tracking, and cross-border growth across UK, UAE, US,
            and Pakistan.
          </p>
        </div>
      </section>

      <InsightsSection showHeader={false} />
      <PreFooterCTA />
    </div>
  );
}
