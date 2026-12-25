import type { Metadata } from "next";
import { BRAND } from "@/data/studio";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Web World Studio handles inquiry and website data.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-black min-h-screen pt-32 sm:pt-40 pb-24">
      <article className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-[#D1D1D6] leading-relaxed">
        <div className="space-y-3 pb-8 hairline-b">
          <p className="micro-label text-[#60A5FA]">Legal</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-[#8E8E93]">
            Effective date: December 2026 • {BRAND.domain}
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            1. Information we collect
          </h2>
          <p className="text-sm">
            When you submit a quote request, contact form, or newsletter signup
            on {BRAND.domain}, we collect the information you explicitly provide
            — such as your name, email address, phone/WhatsApp number, brand
            details, selected services, and project notes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            2. Local quote cart storage
          </h2>
          <p className="text-sm">
            To keep your selected services and PKR / USD display preference
            intact as you browse between pages, our site stores your cart
            locally inside your browser (`localStorage`). This data remains on
            your device unless you submit a quote request.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            3. How we use your details
          </h2>
          <p className="text-sm">
            We use submitted details strictly to respond to your inquiry,
            prepare tailored scope guidance, deliver contracted services, and —
            only if you subscribe — send occasional studio updates. We never
            sell client contact information to third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-white">
            4. Contact
          </h2>
          <p className="text-sm">
            To request removal or correction of your submitted information,
            email{" "}
            <a
              href={`mailto:${BRAND.email}`}
              className="text-[#60A5FA] underline underline-offset-4"
            >
              {BRAND.email}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
