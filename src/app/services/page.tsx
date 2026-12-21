import { Suspense } from "react";
import type { Metadata } from "next";
import { SERVICE_DIVISIONS, TOTAL_SUB_SERVICES } from "@/data/agency";
import { ServicesCatalog } from "@/components/ServicesCatalog";

export const metadata: Metadata = {
  title: "Services — 12 Divisions",
  description: `Browse all ${SERVICE_DIVISIONS.length} Web World Studio divisions and ${TOTAL_SUB_SERVICES} specialized services led by Performance Media Buying, Web & Shopify Full-Stack Coding, SaaS, AI Automation, and China Sourcing.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-white text-[#202124]">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 py-20 text-sm text-[#5F6368]">
            Loading 12 service divisions...
          </div>
        }
      >
        <ServicesCatalog />
      </Suspense>
    </div>
  );
}
