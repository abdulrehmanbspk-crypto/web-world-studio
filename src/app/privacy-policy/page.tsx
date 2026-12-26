import type { Metadata } from "next";
import { CONTACT_CONFIG } from "@/config/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy explaining how Web World Studio collects, uses, and protects inquiry, quote, and order information.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#0A0908] min-h-screen pt-32 sm:pt-40 pb-24">
      <article className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-[#EAE8E4] leading-relaxed">
        <div className="space-y-3 pb-8 hairline-b">
          <p className="micro-label text-[#EAE8E4]">Agency Policies</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-[#9E988F]">
            Effective date: December 2026 • {CONTACT_CONFIG.domain}
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            1. Information we collect
          </h2>
          <p className="text-sm">
            When you submit an order on <code>/cart</code>, request a proposal
            on <code>/quote</code>, send a project inquiry on{" "}
            <code>/contact</code>, or subscribe to updates on{" "}
            {CONTACT_CONFIG.displayDomain}, {CONTACT_CONFIG.brandName} collects
            only the contact and project details you voluntarily enter—including
            your name, email address, phone/WhatsApp number, brand details,
            selected services, and project notes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            2. How we use your information
          </h2>
          <p className="text-sm">
            Submitted information is used solely to prepare quotes, process
            service orders, coordinate project milestones, provide technical
            support, and communicate updates regarding your engagement. We never
            sell, rent, or trade client data to third-party brokers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            3. Form delivery &amp; local browser storage
          </h2>
          <p className="text-sm">
            Your shopping cart selection and currency display preference (PKR /
            USD) are stored locally in your browser so items remain saved across
            pages. Contact, cart order, and quote submissions may be routed via
            Web3Forms directly to our inbox ({CONTACT_CONFIG.email}).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            4. Data access &amp; contact
          </h2>
          <p className="text-sm">
            To update, export, or delete any personal details shared with{" "}
            {CONTACT_CONFIG.brandName}, reach us at{" "}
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
            . Studio location: {CONTACT_CONFIG.address.full}.
          </p>
        </section>
      </article>
    </div>
  );
}

