import type { Metadata } from "next";
import { CONTACT_CONFIG } from "@/config/contact";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing Web World Studio engagements, Launch prices, pass-through costs, milestone payments, and client ownership.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="bg-[#0A0908] min-h-screen pt-32 sm:pt-40 pb-24">
      <article className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-[#EAE8E4] leading-relaxed">
        <div className="space-y-3 pb-8 hairline-b">
          <p className="micro-label text-[#EAE8E4]">Agency Policies</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs font-mono text-[#9E988F]">
            Effective date: December 2026 • {CONTACT_CONFIG.domain}
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            1. Launch prices &amp; custom quotes
          </h2>
          <p className="text-sm">
            Published Launch prices in PKR / USD reflect introductory{" "}
            {CONTACT_CONFIG.brandName} service fees for defined sprint scopes.
            Custom quote items and multi-service proposals are finalized in
            writing prior to project kickoff.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            2. Payment terms &amp; rails
          </h2>
          <p className="text-sm">
            Engagements generally follow a{" "}
            <strong className="text-white">
              {CONTACT_CONFIG.payments.milestonePolicy}
            </strong>{" "}
            unless otherwise agreed in a formal proposal. Accepted payment
            channels include JazzCash, JS Bank, Zindigi by JS, Bank Transfer /
            IBAN, Payoneer, and Wise.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            3. Pass-through, ad spend &amp; government fees
          </h2>
          <p className="text-sm">
            Domain registrations, hosting renewals, third-party SaaS apps, paid
            ad spend (Meta, Google, TikTok, Snapchat, YouTube, LinkedIn), and
            official government filing fees (including US LLC filing and
            Pakistan NTN / PSEB / company registration) are paid separately from
            agency fees at actual authority or platform rates.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            4. 100% client ownership
          </h2>
          <p className="text-sm">
            Upon completion and milestone settlement, clients retain 100%
            ownership of custom source code, domains, Figma files, Shopify
            storefronts, and advertising accounts configured for their brand.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            5. Contact
          </h2>
          <p className="text-sm">
            Questions regarding terms or enterprise MSAs can be directed to{" "}
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="text-[#EAE8E4] underline underline-offset-4"
            >
              {CONTACT_CONFIG.email}
            </a>{" "}
            or{" "}
            <a
              href={`tel:${CONTACT_CONFIG.phoneRaw}`}
              className="text-[#EAE8E4] underline underline-offset-4"
            >
              {CONTACT_CONFIG.phoneDisplay}
            </a>{" "}
            ({CONTACT_CONFIG.address.full}).
          </p>
        </section>
      </article>
    </div>
  );
}
