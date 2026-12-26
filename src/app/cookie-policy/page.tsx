import type { Metadata } from "next";
import { CONTACT_CONFIG } from "@/config/contact";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How Web World Studio uses browser storage and optional analytics/pixel technologies.",
  alternates: {
    canonical: "/cookie-policy",
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-[#0A0908] min-h-screen pt-32 sm:pt-40 pb-24">
      <article className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-[#EAE8E4] leading-relaxed">
        <div className="space-y-3 pb-8 hairline-b">
          <p className="micro-label text-[#EAE8E4]">Agency Policies</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
            Cookie Policy
          </h1>
          <p className="text-xs font-mono text-[#9E988F]">
            Effective date: December 2026 • {CONTACT_CONFIG.domain}
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            1. Essential functional storage
          </h2>
          <p className="text-sm">
            {CONTACT_CONFIG.displayDomain} uses lightweight browser local
            storage solely to remember items added to your shopping cart (
            <code>/cart</code>) and your preferred currency display (PKR / USD)
            while navigating the site.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            2. Analytics &amp; advertising attribution
          </h2>
          <p className="text-sm">
            When enabled in our production configuration, we may use Google
            Analytics 4 (GA4) and Meta Pixel to understand aggregate site
            traffic and measure conversion events (such as cart additions,
            checkout starts, and lead submissions).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            3. Managing cookies
          </h2>
          <p className="text-sm">
            You can clear or restrict cookies and site storage anytime inside
            your browser privacy settings. Disabling local storage may reset
            items saved inside your shopping cart.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            4. Questions
          </h2>
          <p className="text-sm">
            Contact {CONTACT_CONFIG.brandName} at{" "}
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
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}

