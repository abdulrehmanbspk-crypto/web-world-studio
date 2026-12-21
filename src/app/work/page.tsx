import type { Metadata } from "next";
import { CASE_STUDIES } from "@/data/agency";
import { SectionHeading } from "@/components/SectionHeading";
import { WorkShowcase } from "@/components/WorkShowcase";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Case studies CS-01 through CS-04 featuring Kreative.pk Shopify theme migration & Meta Ad architecture, Stripe/Payoneer scaling, China 1688 sourcing, and AI/SaaS workflow automation.",
};

export default function WorkPage() {
  return (
    <div className="bg-white text-[#202124]">
      <section className="border-b border-[#DADCE0] bg-[#F8F9FA]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <SectionHeading
            eyebrow="Case Studies • CS-01 to CS-04"
            title="Engineered Proof Across Media Buying, Shopify & Software"
            description="Inspect how Web World Studio eliminates storefront speed, payment gateway, supply-chain, and automation bottlenecks across global markets."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <WorkShowcase studies={CASE_STUDIES} />
      </section>
    </div>
  );
}
