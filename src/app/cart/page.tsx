import { Suspense } from "react";
import type { Metadata } from "next";
import { CartPageClient } from "@/components/CartPageClient";

export const metadata: Metadata = {
  title: "Shopping Cart & Order",
  description:
    "Review your selected Web World Studio products and Launch Price services, choose a payment method (JazzCash, JS Bank, Zindigi, IBAN, Wise, Payoneer), and place your order.",
};

export default function CartPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black pt-36 px-8 max-w-[1440px] mx-auto text-sm text-[#8E8E93]">
          Loading shopping cart...
        </div>
      }
    >
      <CartPageClient />
    </Suspense>
  );
}

