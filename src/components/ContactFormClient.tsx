"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  ShoppingCart,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import { CONTACT_CONFIG } from "@/config/contact";
import { formatCartSummaryText } from "@/data/services";
import { trackEvent } from "@/lib/analytics";
import { submitAgencyForm } from "@/lib/web3forms";

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const initialProject = searchParams.get("project");
  const initialTopic = searchParams.get("topic");

  const { items, currency, hydrated } = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [market, setMarket] = useState("Pakistan");
  const [budget, setBudget] = useState("Launch Prices (PKR / USD)");
  const [notes, setNotes] = useState(() => {
    if (initialProject) {
      return `Interested in building a project similar to: ${initialProject}.`;
    }
    if (initialTopic === "walkthrough") {
      return "I would like to request a walkthrough of private campaign dashboards and live case studies.";
    }
    return "";
  });
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const summaryText = useMemo(
    () =>
      formatCartSummaryText(items, currency, {
        name,
        email,
        phone,
        company,
        market,
        budget,
        notes,
      }),
    [items, currency, name, email, phone, company, market, budget, notes]
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");
    trackEvent.generateLead("contact-page");

    const res = await submitAgencyForm({
      subject: `Contact Inquiry — ${name}${company ? ` (${company})` : ""}`,
      name,
      email,
      message: summaryText,
      honeypot,
      extraFields: {
        source: "contact-page",
        phone,
        company,
        market,
        budget,
      },
    });

    if (!res.ok) {
      setStatus("error");
      setMessage(res.message);
      return;
    }

    setStatus("success");
    setMessage(res.message);
  }

  const mailtoHref = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${company || name || "Web World Studio"}`
  )}&body=${encodeURIComponent(summaryText)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard error
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-white/10 bg-[#141311] p-6 sm:p-8 lg:p-10 space-y-6"
    >
      {/* Synced Cart / Quote Helper */}
      {hydrated && items.length > 0 ? (
        <div className="rounded-xl border border-white/25 bg-white/[0.06] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs text-white">
            <ShoppingCart className="w-4 h-4 text-[#EAE8E4] shrink-0" />
            <span>
              <strong>{items.length}</strong> selected{" "}
              {items.length === 1 ? "item" : "items"} from your shopping cart
              are attached.
            </span>
          </div>
          <Link
            href="/cart"
            className="text-xs font-medium text-[#EAE8E4] hover:text-white transition-colors shrink-0"
          >
            View /cart →
          </Link>
        </div>
      ) : (
        <div className="rounded-xl border border-white/10 bg-[#191715] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9E988F]">
          <span>Want to select multiple services for a combined quote?</span>
          <Link
            href="/quote"
            className="text-[#EAE8E4] hover:text-white font-medium shrink-0"
          >
            Open /quote builder →
          </Link>
        </div>
      )}

      {/* Spam Honeypot */}
      <input
        type="checkbox"
        tabIndex={-1}
        autoComplete="off"
        checked={honeypot !== ""}
        onChange={(e) => setHoneypot(e.target.checked ? "bot" : "")}
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="c-name" className="text-xs font-medium text-[#EAE8E4]">
            Full name *
          </label>
          <input
            id="c-name"
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-white/15 bg-[#0A0908]/80 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="c-email" className="text-xs font-medium text-[#EAE8E4]">
            Work email *
          </label>
          <input
            id="c-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-white/15 bg-[#0A0908]/80 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="c-phone" className="text-xs font-medium text-[#EAE8E4]">
            Phone / WhatsApp
          </label>
          <input
            id="c-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 / +971 / +44..."
            className="w-full rounded-xl border border-white/15 bg-[#0A0908]/80 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="c-company"
            className="text-xs font-medium text-[#EAE8E4]"
          >
            Brand / Company
          </label>
          <input
            id="c-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name or website"
            className="w-full rounded-xl border border-white/15 bg-[#0A0908]/80 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="c-market" className="text-xs font-medium text-[#EAE8E4]">
            Primary market
          </label>
          <select
            id="c-market"
            value={market}
            onChange={(e) => setMarket(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#0A0908] px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
          >
            <option value="Pakistan">Pakistan</option>
            <option value="UAE / KSA / Oman">UAE / KSA / Oman</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="USA / Canada">USA / Canada</option>
            <option value="Germany / China / Global">
              Germany / China / Global
            </option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="c-budget" className="text-xs font-medium text-[#EAE8E4]">
            Budget range
          </label>
          <select
            id="c-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#0A0908] px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
          >
            <option value="Launch Prices (PKR / USD)">
              Launch Prices (PKR / USD)
            </option>
            <option value="USD $100 – $500">USD $100 – $500</option>
            <option value="USD $500 – $2,000">USD $500 – $2,000</option>
            <option value="USD $2,000 – $10,000+">USD $2,000 – $10,000+</option>
            <option value="Custom Retainer">Custom Retainer</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="c-notes" className="text-xs font-medium text-[#EAE8E4]">
          Project brief &amp; questions *
        </label>
        <textarea
          id="c-notes"
          required
          rows={5}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us what you are building, launching, or scaling — plus any target deadlines or URLs..."
          className="w-full rounded-xl border border-white/15 bg-[#0A0908]/80 px-4 py-3 text-sm text-white placeholder:text-[#9E988F] focus:outline-none focus:border-white resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white hover:text-[#191715] px-6 py-4 text-sm font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-60 cursor-pointer"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending Brief...</span>
          </>
        ) : (
          <>
            <span>Send Project Brief</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      {status === "success" && (
        <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 flex items-start gap-3 text-xs text-emerald-200 leading-relaxed">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>{message}</span>
        </div>
      )}
      {status === "error" && (
        <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-4 text-xs text-red-200">
          {message}
        </div>
      )}

      <div className="pt-4 hairline-t grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#0A0908]/70 hover:border-white/35 px-3 py-2.5 text-xs font-medium text-white cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Copied Summary</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Brief</span>
            </>
          )}
        </button>
        <a
          href={mailtoHref}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#0A0908]/70 hover:border-white px-3 py-2.5 text-xs font-medium text-white"
        >
          <Mail className="w-3.5 h-3.5 text-[#EAE8E4]" />
          <span>Send via Email</span>
        </a>
      </div>
    </form>
  );
}
