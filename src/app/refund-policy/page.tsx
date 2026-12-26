import type { Metadata } from "next";
import { CONTACT_CONFIG } from "@/config/contact";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Transparent milestone cancellation and refund policy for Web World Studio digital services, ad retainers, and third-party fees.",
  alternates: {
    canonical: "/refund-policy",
  },
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-[#0A0908] min-h-screen pt-32 sm:pt-40 pb-24">
      <article className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-[#EAE8E4] leading-relaxed">
        <div className="space-y-3 pb-8 hairline-b">
          <p className="micro-label text-[#EAE8E4]">Agency Policies</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
            Refund Policy
          </h1>
          <p className="text-xs font-mono text-[#9E988F]">
            Effective date: December 2026 • {CONTACT_CONFIG.domain}
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            1. Before project kickoff
          </h2>
          <p className="text-sm">
            If you cancel an order or sprint before engineering, design, or
            campaign execution has commenced and no third-party costs have been
            incurred, {CONTACT_CONFIG.brandName} will issue a full refund of the
            advance payment via the original rail (minus any non-reversible bank
            or payment gateway transfer charges).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            2. Active milestone projects
          </h2>
          <p className="text-sm">
            Under our {CONTACT_CONFIG.payments.milestonePolicy}, work completed
            and delivered up to a cancellation notice is billed proportionally.
            Any unused balance of an advance beyond completed milestones and
            logged engineering/design hours is eligible for a partial refund.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            3. Non-refundable pass-through &amp; third-party fees
          </h2>
          <p className="text-sm">
            Domain purchases, hosting plans, paid software themes/licenses,
            ad-platform spend, China sourcing supplier deposits, and government
            filing fees (US LLC, NTN, PSEB, or corporate registry charges) are
            paid to external authorities or providers and cannot be refunded once
            submitted.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            4. Quality guarantee &amp; revision support
          </h2>
          <p className="text-sm">
            Every sprint includes structured review checkpoints so deliverables
            match the agreed scope before final handover. To request a refund
            review or raise a delivery issue, contact{" "}
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="text-[#EAE8E4] underline underline-offset-4"
            >
              {CONTACT_CONFIG.email}
            </a>{" "}
            or call{" "}
            <a
              href={`tel:${CONTACT_CONFIG.phoneRaw}`}
              className="text-[#EAE8E4] underline underline-offset-4"
            >
              {CONTACT_CONFIG.phoneDisplay}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}

