import { Suspense } from "react";
import type { Metadata } from "next";
import { QuotePageClient } from "@/components/QuotePageClient";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Select multiple Web World Studio products and digital services, share your project timeline and requirements, and receive a tailored agency quote.",
};

export default function QuotePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black pt-36 px-8 max-w-[1440px] mx-auto text-sm text-[#8E8E93]">
          Loading quote builder...
        </div>
      }
    >
      <QuotePageClient />
    </Suspense>
  );
}

