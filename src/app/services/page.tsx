import { Suspense } from "react";
import type { Metadata } from "next";
import { ServicesClient } from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Services & Launch Prices (PKR / USD)",
  description:
    "Explore transparent Launch prices in PKR / USD across websites, Shopify stores, custom web apps, UI/UX, Meta/Google/TikTok ads, SEO, China sourcing, US LLC filing, NTN/PSEB registration, and AI setup.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black pt-36 px-8 max-w-[1440px] mx-auto text-sm text-[#8E8E93]">
          Loading services &amp; Launch prices...
        </div>
      }
    >
      <ServicesClient />
    </Suspense>
  );
}
