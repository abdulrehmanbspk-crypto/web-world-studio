"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageSquare,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import {
  formatCartSummaryText,
  formatServicePrice,
  getServiceById,
} from "@/data/services";
import { BRAND } from "@/data/studio";

export function ContactFormClient() {
  const { items, currency, hydrated, openDrawer } = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [market, setMarket] = useState("United Kingdom");
  const [budget, setBudget] = useState("Launch Prices (PKR / USD)");
  const [notes, setNotes] = useState("");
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

    const selectedServices = items
      .map((entry) => {
        const svc = getServiceById(entry.serviceId);
        if (!svc) return null;
        return {
          id: svc.id,
          name: svc.name,
          quantity: entry.quantity,
          priceLabel: svc.priceLabel,
          displayPrice: formatServicePrice(svc, currency),
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          market,
          budget,
          notes,
          currency,
          selectedServices,
          summaryText,
          source: "contact-page",
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Please check your details and try again.");
        return;
      }
      setStatus("success");
      setMessage(data.message || "Project inquiry received.");
    } catch {
      setStatus("error");
      setMessage(
        "Unable to reach server. Please use Email or WhatsApp below."
      );
    }
  }

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${company || name || "Web World Studio"}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const cleanWa = BRAND.whatsappNumber.replace(/[^\d]/g, "");
  const whatsappHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(summaryText)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-6 sm:p-8 lg:p-10 space-y-6"
    >
      {/* Synced Cart Banner */}
      {hydrated && items.length > 0 ? (
        <div className="rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs text-white">
            <ShoppingBag className="w-4 h-4 text-[#60A5FA] shrink-0" />
            <span>
              <strong>{items.length}</strong> selected{" "}
              {items.length === 1 ? "service" : "services"} from your cart will
              be attached automatically.
            </span>
          </div>
          <button
            type="button"
            onClick={openDrawer}
            className="text-xs font-medium text-[#60A5FA] hover:text-white transition-colors shrink-0 text-left sm:text-right cursor-pointer"
          >
            Review cart →
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-white/10 bg-[#111114] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8E8E93]">
          <span>
            Want fixed PKR / USD Launch prices attached to your inquiry?
          </span>
          <Link
            href="/services"
            className="text-[#60A5FA] hover:text-white font-medium shrink-0"
          >
            Browse Services →
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="c-name" className="text-xs font-medium text-[#D1D1D6]">
            Full name *
          </label>
          <input
            id="c-name"
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-[#3B82F6]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="c-email" className="text-xs font-medium text-[#D1D1D6]">
            Work email *
          </label>
          <input
            id="c-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-[#3B82F6]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="c-phone" className="text-xs font-medium text-[#D1D1D6]">
            WhatsApp / Phone
          </label>
          <input
            id="c-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+44 / +971 / +92..."
            className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-[#3B82F6]"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="c-company"
            className="text-xs font-medium text-[#D1D1D6]"
          >
            Brand / Company
          </label>
          <input
            id="c-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name or website"
            className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-[#3B82F6]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="c-market" className="text-xs font-medium text-[#D1D1D6]">
            Primary market
          </label>
          <select
            id="c-market"
            value={market}
            onChange={(e) => setMarket(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white focus:outline-none focus:border-[#3B82F6]"
          >
            <option value="United Kingdom">United Kingdom</option>
            <option value="UAE / GCC">UAE / GCC</option>
            <option value="United States">United States</option>
            <option value="Pakistan">Pakistan</option>
            <option value="Global">Global</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="c-budget" className="text-xs font-medium text-[#D1D1D6]">
            Budget range
          </label>
          <select
            id="c-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white focus:outline-none focus:border-[#3B82F6]"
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
        <label htmlFor="c-notes" className="text-xs font-medium text-[#D1D1D6]">
          Project brief &amp; questions *
        </label>
        <textarea
          id="c-notes"
          required
          rows={5}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us what you are building, launching, or scaling — plus any target deadlines or URLs..."
          className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-[#3B82F6] resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-6 py-4 text-sm font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-60 cursor-pointer"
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

      <div className="pt-4 hairline-t grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-black/50 hover:border-white/35 px-3 py-2.5 text-xs font-medium text-white cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Copied</span>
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
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-black/50 hover:border-[#3B82F6] px-3 py-2.5 text-xs font-medium text-white"
        >
          <Mail className="w-3.5 h-3.5 text-[#60A5FA]" />
          <span>Open Email</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-black/50 hover:border-emerald-500/50 px-3 py-2.5 text-xs font-medium text-white"
        >
          <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
          <span>WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
