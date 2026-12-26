"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp, CheckCircle2, Loader2 } from "lucide-react";
import { StudioLogo } from "@/components/StudioLogo";
import {
  FuzzyCritterFooter,
  type Critter,
  type FooterColumn,
} from "@/components/ui/fuzzy-critter-footer";
import { CONTACT_CONFIG } from "@/config/contact";
import { BRAND } from "@/data/studio";

const WWS_COLUMNS: FooterColumn[] = [
  {
    title: "Studio",
    links: [
      { label: "Work & Portfolio", href: "/work" },
      { label: "Services & Prices", href: "/services" },
      { label: "Shopping Cart", href: "/cart" },
      { label: "Get a Quote", href: "/quote" },
      { label: "Capabilities", href: "/capabilities" },
      { label: "About & Team", href: "/about" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Disciplines",
    links: [
      { label: "Web & Apps", href: "/services?category=web-apps" },
      { label: "Shopify & Commerce", href: "/services?category=ecommerce" },
      { label: "Brand & UI/UX", href: "/services?category=branding-uiux" },
      { label: "Paid Media & SEO", href: "/services?category=paid-media-growth" },
      { label: "Sourcing & POS", href: "/services?category=sourcing-marketplaces" },
      { label: "US LLC & AI Setup", href: "/services?category=business-ai" },
    ],
  },
  {
    title: "Connect",
    links: CONTACT_CONFIG.socials.map((s) => ({
      label: s.label,
      href: s.href,
    })),
  },
];

const WWS_LEGAL = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

/** Curated Obsidian × Champagne Gold editorial studio critter palette */
const WWS_CRITTERS: Critter[] = [
  { shape: "cloud", colors: ["#c59e55", "#f3dfb2"], eyes: "dashes", size: 1.08 },
  { shape: "flower", colors: ["#b85c6f", "#f0b8c5"], eyes: "short", size: 0.86 },
  { shape: "cube", colors: ["#2d5e9e", "#9ec5f2"], eyes: "pills", size: 1.2 },
  {
    shape: "triangle",
    colors: ["#c84b31", "#f4a88e"],
    eyes: "short",
    size: 1.04,
  },
  { shape: "bean", colors: ["#2e8b5f", "#9ee0bc"], eyes: "big", size: 0.96 },
  { shape: "puff", colors: ["#6d5fa8", "#cbc2f0"], eyes: "pills", size: 0.95 },
];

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

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const engagementStrip = (
    <div className="hairline-b relative z-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-10 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="micro-label">Ready To Build</p>
          <p className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white">
            Have a project, storefront, or growth target in mind?
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            24/7 Remote Desk • EST / GMT / GST / PKT • 50/50 Milestones
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors"
          >
            <span>Build Custom Quote</span>
          </Link>
        </div>
      </div>
    </div>
  );

  const brandColumn = (
    <div className="space-y-5">
      <Link
        href="/"
        className="inline-flex items-center"
        aria-label="Web World Studio home"
      >
        <StudioLogo markSize={36} showFullOnMobile showTagline />
      </Link>
      <p className="text-sm text-[#9E988F] leading-relaxed max-w-sm">
        Digital services agency uniting custom web engineering, Shopify commerce
        systems, brand identity, and performance media buying across Pakistan,
        Middle East, UK, USA, and Europe.
      </p>
      <div className="space-y-1.5 text-sm">
        <p>
          <a
            href={`mailto:${CONTACT_CONFIG.email}`}
            className="font-medium text-white hover:underline underline-offset-4 transition-colors break-all"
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
  );

  const marketsAndDispatch = (
    <div className="mt-10 pt-8 hairline-t grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
      <div className="lg:col-span-7 space-y-2">
        <p className="micro-label">Markets &amp; Payment Rails</p>
        <p className="text-xs sm:text-sm text-white leading-relaxed">
          {CONTACT_CONFIG.markets.summary}
        </p>
        <p className="text-[11px] text-[#9E988F]">
          JazzCash • JS Bank • Zindigi • Bank/IBAN • Wise • Payoneer •{" "}
          {CONTACT_CONFIG.payments.milestonePolicy}
        </p>
      </div>

      <div className="lg:col-span-5 space-y-2.5">
        <p className="micro-label">Studio Dispatch</p>
        <form onSubmit={handleSubscribe} className="space-y-2">
          <div className="flex items-center rounded-full border border-white/15 bg-[#141311] focus-within:border-[var(--accent)] transition-colors p-1 pl-4">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full bg-transparent text-sm text-white placeholder:text-[#9E988F] focus:outline-none py-1.5"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white transition-colors disabled:opacity-60 cursor-pointer"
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
  );

  return (
    <FuzzyCritterFooter
      wordmark="Web World Studio"
      copyright={BRAND.copyright}
      topContent={engagementStrip}
      brandSlot={brandColumn}
      columns={WWS_COLUMNS}
      afterGridSlot={marketsAndDispatch}
      legal={WWS_LEGAL}
      critters={WWS_CRITTERS}
      density={0.65}
      gravity={2400}
      bounce={0.34}
      wind={1}
      sound
      volume={0.22}
      curve
      idleHops
      dropLabel="Drop critters again"
      extraBottomSlot={
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:border-white px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-white transition-colors cursor-pointer"
          aria-label="Scroll back to top"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3 h-3" />
        </button>
      }
    />
  );
}
