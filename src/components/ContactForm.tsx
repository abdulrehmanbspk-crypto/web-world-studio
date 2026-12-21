"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { BUDGET_OPTIONS, SERVICE_DIVISIONS } from "@/data/agency";

const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_WEB3FORMS_KEY";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const searchParams = useSearchParams();
  const paramService = searchParams.get("service");
  const paramCapability = searchParams.get("capability");

  const validParamService =
    paramService &&
    SERVICE_DIVISIONS.some((division) => division.title === paramService)
      ? paramService
      : null;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [serviceSelection, setServiceSelection] = useState<{
    param: string | null;
    val: string;
  } | null>(null);
  const service =
    serviceSelection && serviceSelection.param === paramService
      ? serviceSelection.val
      : (validParamService ?? SERVICE_DIVISIONS[0].title);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState(
    paramCapability
      ? `Interested in ${paramCapability} (${validParamService ?? "Web World Studio"}). Please share scope & timeline.`
      : ""
  );
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (WEB3FORMS_KEY === "YOUR_WEB3FORMS_KEY") {
      setSubmitState({
        status: "error",
        message:
          "Web3Forms access key is not configured yet. Add NEXT_PUBLIC_WEB3FORMS_KEY in .env.local (or Cloudflare Pages environment variables) to enable live inbox delivery.",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Web World Studio Inquiry — ${service}`,
          from_name: "Web World Studio Website",
          name,
          email,
          service_category: service,
          budget,
          message,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success) {
        setSubmitState({
          status: "success",
          message:
            "Inquiry received. A managing partner will review your brief and respond within 24 hours.",
        });
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setSubmitState({
          status: "error",
          message:
            result.message ||
            "Submission failed. Please verify your inputs and try again.",
        });
      }
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending inquiry. Please check your connection and try again.",
      });
    }
  }

  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmit={handleSubmit}
      className="card-google rounded-2xl p-6 md:p-8"
      noValidate={false}
    >
      <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
      <input
        type="hidden"
        name="subject"
        value={`Web World Studio Inquiry — ${service}`}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5F6368]"
          >
            Name <span className="text-[#1A73E8]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            required
            className="mt-2 w-full rounded-lg border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 text-sm text-[#202124] placeholder:text-[#5F6368]/60 focus:border-[#1A73E8] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5F6368]"
          >
            Email <span className="text-[#1A73E8]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="founder@company.com"
            required
            className="mt-2 w-full rounded-lg border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 text-sm text-[#202124] placeholder:text-[#5F6368]/60 focus:border-[#1A73E8] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5F6368]"
          >
            Service Category <span className="text-[#1A73E8]">*</span>
          </label>
          <select
            id="contact-service"
            name="service_category"
            value={service}
            onChange={(e) =>
              setServiceSelection({ param: paramService, val: e.target.value })
            }
            required
            className="mt-2 w-full rounded-lg border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 text-sm text-[#202124] focus:border-[#1A73E8] focus:bg-white focus:outline-none"
          >
            {SERVICE_DIVISIONS.map((division) => (
              <option key={division.id} value={division.title}>
                {division.number}. {division.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-budget"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5F6368]"
          >
            Budget <span className="text-[#1A73E8]">*</span>
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            required
            className="mt-2 w-full rounded-lg border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 text-sm text-[#202124] focus:border-[#1A73E8] focus:bg-white focus:outline-none"
          >
            {BUDGET_OPTIONS.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-[#5F6368]"
        >
          Message <span className="text-[#1A73E8]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your paid ads / media buying targets, Shopify or Next.js build, SaaS software, or sourcing needs..."
          required
          className="mt-2 w-full rounded-lg border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 text-sm text-[#202124] placeholder:text-[#5F6368]/60 focus:border-[#1A73E8] focus:bg-white focus:outline-none"
        />
      </div>

      {submitState.status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-[#CEEAD6] bg-[#E6F4EA] p-4 text-sm text-[#137333]"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-[#188038]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>{submitState.message}</span>
        </div>
      )}

      {submitState.status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-[#FDE293] bg-[#FEF7E0] p-4 text-sm text-[#B06000]"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#B06000]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>{submitState.message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitState.status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1A73E8] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1557B0] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitState.status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
            Sending Project Brief...
          </>
        ) : (
          <>
            Send Inquiry
            <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
