"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { BUDGET_OPTIONS, MARKET_OPTIONS } from "@/data/agency";

interface SubmittedSnapshot {
  fullName: string;
  companyUrl: string;
  targetMarket: string;
  serviceTitle: string;
  budget: string;
}

export function ProposalForm() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const matchedParamService =
    SERVICES_DATA.find((s) => s.slug === serviceParam)?.slug ??
    SERVICES_DATA[0].slug;

  // Derived selection state without synchronous setState in useEffect
  const [serviceChoice, setServiceChoice] = useState<{
    param: string | null;
    val: string;
  } | null>(null);
  const selectedServiceSlug =
    serviceChoice && serviceChoice.param === serviceParam
      ? serviceChoice.val
      : matchedParamService;

  const [fullName, setFullName] = useState("");
  const [companyUrl, setCompanyUrl] = useState("");
  const [targetMarket, setTargetMarket] = useState<string>(MARKET_OPTIONS[0]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[0]);
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState<SubmittedSnapshot | null>(null);

  const selectedServiceObj =
    SERVICES_DATA.find((s) => s.slug === selectedServiceSlug) ??
    SERVICES_DATA[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted({
      fullName: fullName.trim(),
      companyUrl: companyUrl.trim(),
      targetMarket,
      serviceTitle: `${selectedServiceObj.title} (${selectedServiceObj.priceDisplay})`,
      budget,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setFullName("");
    setCompanyUrl("");
    setBrief("");
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm sm:p-10">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E3A8A]/10 text-[#1E3A8A]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="display-tight mt-5 text-2xl font-bold text-[#111827]">
          Proposal request received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
          Thank you, <span className="font-semibold text-[#111827]">{submitted.fullName}</span>. Our scoping lead has logged your brief and will prepare a tailored timeline and scope breakdown.
        </p>

        <dl className="mt-6 space-y-3 rounded-2xl border border-[#E5E7EB] bg-[#F3F4F6] p-5 text-sm">
          <div className="flex flex-col justify-between gap-1 sm:flex-row">
            <dt className="text-[#4B5563]">Selected Service</dt>
            <dd className="font-semibold text-[#111827]">{submitted.serviceTitle}</dd>
          </div>
          <div className="flex flex-col justify-between gap-1 sm:flex-row">
            <dt className="text-[#4B5563]">Target Market</dt>
            <dd className="font-medium text-[#111827]">{submitted.targetMarket}</dd>
          </div>
          <div className="flex flex-col justify-between gap-1 sm:flex-row">
            <dt className="text-[#4B5563]">Estimated Budget</dt>
            <dd className="font-medium text-[#111827]">{submitted.budget}</dd>
          </div>
          {submitted.companyUrl && (
            <div className="flex flex-col justify-between gap-1 sm:flex-row">
              <dt className="text-[#4B5563]">Website / Company</dt>
              <dd className="font-medium text-[#111827]">{submitted.companyUrl}</dd>
            </div>
          )}
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] transition hover:border-[#1E3A8A]/40"
          >
            <RotateCcw className="h-4 w-4" />
            Submit Another Brief
          </button>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3A8A] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#2563EB]"
          >
            Review Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm sm:p-10"
    >
      <div className="border-b border-[#E5E7EB] pb-5">
        <h2 className="display-tight text-2xl font-bold text-[#111827]">
          Project Proposal Intake
        </h2>
        <p className="mt-1.5 text-sm text-[#4B5563]">
          Share your scope, target market, and timeline to receive a structured proposal.
        </p>
      </div>

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="full-name"
              className="block text-sm font-medium text-[#111827]"
            >
              Full Name <span className="text-[#1E3A8A]">*</span>
            </label>
            <input
              id="full-name"
              name="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="company-url"
              className="block text-sm font-medium text-[#111827]"
            >
              Company / Website URL <span className="text-[#1E3A8A]">*</span>
            </label>
            <input
              id="company-url"
              name="companyUrl"
              type="text"
              required
              value={companyUrl}
              onChange={(e) => setCompanyUrl(e.target.value)}
              placeholder="https://yourcompany.com"
              className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="target-market"
              className="block text-sm font-medium text-[#111827]"
            >
              Target Market
            </label>
            <select
              id="target-market"
              name="targetMarket"
              value={targetMarket}
              onChange={(e) => setTargetMarket(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none"
            >
              {MARKET_OPTIONS.map((market) => (
                <option key={market} value={market}>
                  {market}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="budget"
              className="block text-sm font-medium text-[#111827]"
            >
              Estimated Budget
            </label>
            <select
              id="budget"
              name="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none"
            >
              {BUDGET_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="service-select"
            className="block text-sm font-medium text-[#111827]"
          >
            Service Needed
          </label>
          <select
            id="service-select"
            name="service"
            value={selectedServiceSlug}
            onChange={(e) =>
              setServiceChoice({ param: serviceParam, val: e.target.value })
            }
            className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none"
          >
            {SERVICES_DATA.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title} — {service.priceDisplay}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-[#4B5563]">
            {selectedServiceObj.billingNote} &middot; Typical timeline:{" "}
            {selectedServiceObj.timeline}
          </p>
        </div>

        <div>
          <label
            htmlFor="project-brief"
            className="block text-sm font-medium text-[#111827]"
          >
            Project Brief <span className="text-[#1E3A8A]">*</span>
          </label>
          <textarea
            id="project-brief"
            name="brief"
            rows={4}
            required
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="Outline your current website or ad account status, goals for the UK/UAE market, and desired launch window..."
            className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E3A8A] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2563EB]"
        >
          Submit Proposal Request
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
