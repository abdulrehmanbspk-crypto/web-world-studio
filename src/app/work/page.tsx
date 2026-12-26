import type { Metadata } from "next";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { WorkShowcase } from "@/components/WorkShowcase";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore Web World Studio projects across Kreative.pk Shopify e-commerce, multi-channel Meta/Google/TikTok paid acquisition, international marketplaces, and Next.js engineering.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <div className="bg-[#0A0908] min-h-screen">
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-5">
          <p className="micro-label text-[#EAE8E4]">Projects &amp; Portfolio</p>
          <h1
            className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-white max-w-4xl"
            style={{ fontSize: "clamp(2.8rem, 6.8vw, 6rem)" }}
          >
            Real systems shipped.
            <br />
            Built to convert.
          </h1>
          <p className="text-base sm:text-lg text-[#EAE8E4] max-w-2xl leading-relaxed">
            Filter by E-Commerce, Paid Media, or Web Engineering. Click any
            project card to open the full scope, Challenge → Solution
            breakdown, deliverables, and instant matching services.
          </p>
        </div>
      </section>

      <WorkShowcase showHeader={false} showFilters />
      <PreFooterCTA />
    </div>
  );
}
