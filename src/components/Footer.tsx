"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { CONTACT_CONFIG } from "@/config/contact";
import { BRAND } from "@/data/studio";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("submitting");
    setFeedback("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please enter a valid email address.");
        return;
      }
      setStatus("success");
      setFeedback(
        data.message || "You're subscribed to Web World Studio dispatches."
      );
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network issue — please try again.");
    }
  }

  return (
    <footer className="relative z-10 bg-[#0A0908] hairline-t text-[#EAE8E4]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-16 lg:pt-24 pb-28 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand & Real Contact Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="font-display font-extrabold tracking-tight text-white text-xl">
                {BRAND.shortMark}
              </span>
              <span className="h-4 w-px bg-white/25" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
                {BRAND.name}
              </span>
            </Link>
            <p className="text-sm text-[#9E988F] leading-relaxed max-w-sm">
              Digital services studio uniting custom web engineering, Shopify
              commerce systems, branding, and performance media buying across
              Pakistan, Middle East, and global markets.
            </p>
            <div className="space-y-1.5 text-sm">
              <p>
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="font-medium text-white hover:text-[#EAE8E4] transition-colors"
                >
                  {CONTACT_CONFIG.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${CONTACT_CONFIG.phoneRaw}`}
                  className="text-xs font-mono text-[#EAE8E4] hover:text-white transition-colors"
                >
                  {CONTACT_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-[#9E988F] leading-relaxed pt-1">
                {CONTACT_CONFIG.address.full}
              </p>
              <p className="text-[11px] text-[#9E988F]">
                {CONTACT_CONFIG.hours.remote} • {CONTACT_CONFIG.hours.physical}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <p className="micro-label">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Work & Portfolio", href: "/work" },
                { label: "Services & Prices", href: "/services" },
                { label: "Shopping Cart", href: "/cart" },
                { label: "Get a Quote", href: "/quote" },
                { label: "Capabilities", href: "/capabilities" },
                { label: "About & Team", href: "/about" },
                { label: "Insights", href: "/insights" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#EAE8E4]/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2 space-y-4">
            <p className="micro-label">Services</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Web & Apps", href: "/services?category=web-apps" },
                { label: "Shopify & Commerce", href: "/services?category=ecommerce" },
                { label: "Brand & UI/UX", href: "/services?category=branding-uiux" },
                { label: "Paid Media & SEO", href: "/services?category=paid-media-growth" },
                { label: "Sourcing & POS", href: "/services?category=sourcing-marketplaces" },
                { label: "US LLC & AI Setup", href: "/services?category=business-ai" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#EAE8E4]/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Markets, Payments & Dispatch */}
          <div className="lg:col-span-4 space-y-7">
            <div className="space-y-2.5">
              <p className="micro-label">Markets Served</p>
              <p className="text-xs sm:text-sm text-white leading-relaxed">
                {CONTACT_CONFIG.markets.summary}
              </p>
              <p className="text-[11px] text-[#9E988F]">
                Accepted Rails: JazzCash • JS Bank • Zindigi • Bank/IBAN • Wise
                • Payoneer ({CONTACT_CONFIG.payments.milestonePolicy})
              </p>
            </div>

            <div className="space-y-3">
              <p className="micro-label">Studio Dispatch</p>
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="flex items-center rounded-full border border-white/15 bg-[#141311] focus-within:border-white transition-colors p-1 pl-4">
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.com"
                    className="w-full bg-transparent text-sm text-white placeholder:text-[#9E988F] focus:outline-none py-1.5"
                  />
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white hover:text-[#191715] transition-colors disabled:opacity-60 cursor-pointer"
                    aria-label="Subscribe"
                  >
                    {status === "submitting" ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {status === "success" && (
                  <p className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{feedback}</span>
                  </p>
                )}
                {status === "error" && (
                  <p className="text-xs text-red-400">{feedback}</p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Signature monumental agency wordmark */}
        <div className="mt-16 pt-10 hairline-t overflow-hidden select-none">
          <p
            className="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.88] text-white/90"
            style={{ fontSize: "clamp(2.2rem, 8.8vw, 8.2rem)" }}
          >
            Web World Studio
          </p>
        </div>

        {/* Bottom legal & social bar */}
        <div className="mt-10 pt-8 hairline-t flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-xs text-[#9E988F]">
          <p>{BRAND.copyright}</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {CONTACT_CONFIG.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link
              href="/refund-policy"
              className="hover:text-white transition-colors"
            >
              Refund Policy
            </Link>
            <Link
              href="/cookie-policy"
              className="hover:text-white transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
