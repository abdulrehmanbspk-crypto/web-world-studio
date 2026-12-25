import type { Metadata } from "next";
import { BRAND } from "@/data/studio";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing Web World Studio engagements and pricing.",
};

export default function TermsPage() {
  return (
    <div className="bg-black min-h-screen pt-32 sm:pt-40 pb-24">
      <article className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-[#D1D1D6] leading-relaxed">
        <div className="space-y-3 pb-8 hairline-b">
          <p className="micro-label text-[#60A5FA]">Legal</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs font-mono text-[#8E8E93]">
            Effective date: December 2026 • {BRAND.domain}
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            1. Launch prices &amp; estimates
          </h2>
          <p className="text-sm">
            Published Launch prices in PKR / USD reflect introductory studio
            fees for standard scopes listed on our Services page. Cart totals
            are non-binding estimates until confirmed in a written project
            statement or invoice.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            2. Pass-through &amp; government fees
          </h2>
          <p className="text-sm">
            Domain purchases, hosting plans, third-party SaaS subscriptions, ad
            spend, and official government filing fees (including US LLC filing
            and Pakistan NTN / PSEB / company registration authorities) are
            separate from {BRAND.name}&apos;s service fees and billed at actual
            cost.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            3. Ownership &amp; handover
          </h2>
          <p className="text-sm">
            Upon full settlement of agreed milestones, clients retain full
            ownership of custom code repositories, domains, design deliverables,
            and ad/store accounts configured specifically for their brand.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            4. Questions
          </h2>
          <p className="text-sm">
            Reach our studio desk at{" "}
            <a
              href={`mailto:${BRAND.email}`}
              className="text-[#60A5FA] underline underline-offset-4"
            >
              {BRAND.email}
            </a>{" "}
            for custom agreements, NDAs, or enterprise MSAs.
          </p>
        </section>
      </article>
    </div>
  );
}
