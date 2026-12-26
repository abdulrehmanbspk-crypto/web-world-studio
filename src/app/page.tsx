import { CapabilitiesAccordion } from "@/components/CapabilitiesAccordion";
import { HeroSection } from "@/components/HeroSection";
import { ImpactStrip } from "@/components/ImpactStrip";
import { InsightsSection } from "@/components/InsightsSection";
import { LaunchPricingTeaser } from "@/components/LaunchPricingTeaser";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { ProcessSection } from "@/components/ProcessSection";
import { ShowreelCinemaBand } from "@/components/ShowreelCinemaBand";
import { StatementSection } from "@/components/StatementSection";
import { TestimonialsFaqSection } from "@/components/TestimonialsFaqSection";
import { WorkShowcase } from "@/components/WorkShowcase";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatementSection />
      <WorkShowcase showHeader showFilters />
      <ShowreelCinemaBand />
      <CapabilitiesAccordion />
      <ImpactStrip />
      <ProcessSection />
      <LaunchPricingTeaser />
      <TestimonialsFaqSection />
      <InsightsSection showHeader />
      <PreFooterCTA />
    </>
  );
}
