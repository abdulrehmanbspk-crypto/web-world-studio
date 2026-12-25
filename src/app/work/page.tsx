import type { Metadata } from "next";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { WorkShowcase } from "@/components/WorkShowcase";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore Web World Studio showcase engagements across performance ads, Shopify e-commerce, custom web apps, brand identity, UI/UX, and AI automation.",
};

export default function WorkPage() {
  return (
    <div className="bg-black min-h-screen">
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-5">
          <p className="micro-label text-[#60A5FA]">Selected Work</p>
          <h1
            className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-white max-w-4xl"
            style={{ fontSize: "clamp(2.8rem, 6.8vw, 6rem)" }}
          >
            Built to look iconic.
            <br />
            Engineered to convert.
          </h1>
          <p className="text-base sm:text-lg text-[#D1D1D6] max-w-2xl leading-relaxed">
            Hover any motion-enabled card to preview the reel. Click any
            engagement to inspect the challenge, architecture, outcome, and
            matching Launch Price services.
          </p>
        </div>
      </section>

      <WorkShowcase showHeader={false} showFilters />
      <PreFooterCTA />
    </div>
  );
}
