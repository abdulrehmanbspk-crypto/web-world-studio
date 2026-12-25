"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { BRAND, GLOBAL_HUBS } from "@/data/studio";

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
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please enter a valid email address.");
        return;
      }
      setStatus("success");
      setFeedback(data.message || "You're subscribed to Web World Studio dispatches.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network issue — please try again.");
    }
  }

  return (
    <footer className="bg-black hairline-t text-[#D1D1D6]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand column */}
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
            <p className="text-sm text-[#8E8E93] leading-relaxed max-w-sm">
              A global digital studio uniting custom web engineering, Shopify
              commerce systems, brand UI/UX, AI enablement, and performance
              media buying under one roof.
            </p>
            <div className="pt-1">
              <a
                href={`mailto:${BRAND.email}`}
                className="text-sm font-medium text-white hover:text-[#60A5FA] transition-colors"
              >
                {BRAND.email}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <p className="micro-label">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Work", href: "/work" },
                { label: "Services & Prices", href: "/services" },
                { label: "Capabilities", href: "/capabilities" },
                { label: "About", href: "/about" },
                { label: "Insights", href: "/insights" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#D1D1D6]/80 hover:text-white transition-colors"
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
                    className="text-[#D1D1D6]/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Markets & Newsletter */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-3">
              <p className="micro-label">Global Markets</p>
              <p className="text-sm text-white">
                {GLOBAL_HUBS.map((h) => h.city).join(" • ")}
              </p>
              <p className="text-xs text-[#8E8E93]">
                Remote delivery desks across GMT, GST, EST & PKT time zones.
              </p>
            </div>

            <div className="space-y-3">
              <p className="micro-label">Studio Dispatch</p>
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="flex items-center rounded-full border border-white/15 bg-[#0B0B0D] focus-within:border-[#3B82F6] transition-colors p-1 pl-4">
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
                    className="w-full bg-transparent text-sm text-white placeholder:text-[#8E8E93] focus:outline-none py-1.5"
                  />
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white transition-colors disabled:opacity-60 cursor-pointer"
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

        {/* Bottom legal bar */}
        <div className="mt-16 pt-8 hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8E8E93]">
          <p>{BRAND.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            {BRAND.socials.map((s) => (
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
            <span className="h-3 w-px bg-white/15 hidden sm:inline-block" />
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
