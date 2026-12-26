import { NextResponse } from "next/server";
import { CONTACT_CONFIG } from "@/config/contact";

interface InquiryPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  market?: string;
  stage?: string;
  timeline?: string;
  budget?: string;
  notes?: string;
  currency?: string;
  subject?: string;
  selectedServices?: {
    id: string;
    name: string;
    quantity: number;
    priceLabel: string;
    displayPrice: string;
  }[];
  summaryText?: string;
  source?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: InquiryPayload;
  try {
    body = (await req.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() || "";
  const email = body.email?.trim() || "";
  const notes = body.notes?.trim() || "";

  if (!name || name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const referenceId = `WWS-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const web3formsKey =
    process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ||
    process.env.VITE_WEB3FORMS_KEY?.trim() ||
    "";
  const resendKey = process.env.RESEND_API_KEY?.trim() || "";
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || CONTACT_CONFIG.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";

  const subject =
    body.subject?.trim() ||
    `New Submission [${referenceId}] — ${name}${body.company ? ` (${body.company})` : ""}`;
  const textBody =
    body.summaryText ||
    [
      `Reference: ${referenceId}`,
      `Source: ${body.source || "website"}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${body.phone || "—"}`,
      `Company: ${body.company || "—"}`,
      `Market: ${body.market || "—"}`,
      `Stage: ${body.stage || "—"}`,
      `Timeline: ${body.timeline || "—"}`,
      `Budget: ${body.budget || "—"}`,
      "",
      "Selected Services:",
      ...(body.selectedServices?.length
        ? body.selectedServices.map(
            (s) =>
              `- ${s.name} x${s.quantity} (${s.priceLabel}: ${s.displayPrice})`
          )
        : ["- General inquiry"]),
      "",
      "Notes / Queries:",
      notes || "—",
    ].join("\n");

  if (web3formsKey) {
    try {
      const wRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject,
          from_name: "Web World Studio Website",
          name,
          email,
          replyto: email,
          message: textBody,
        }),
      });
      const wData = (await wRes.json()) as {
        success?: boolean;
        message?: string;
      };
      if (wRes.ok && wData.success) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          referenceId,
          message: `Submission received (${referenceId}). Delivered directly to ${CONTACT_CONFIG.email} — we will respond shortly.`,
        });
      }
    } catch (err) {
      console.error("[contact] Web3Forms error:", err);
    }
  }

  if (resendKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject,
          text: textBody,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          referenceId,
          message: `Submission received (${referenceId}). Delivered directly to ${toEmail}.`,
        });
      }
    } catch (err) {
      console.error("[contact] Resend network error:", err);
    }
  }

  console.info("[contact] Submission captured (configure NEXT_PUBLIC_WEB3FORMS_KEY for live email dispatch):", {
    referenceId,
    name,
    email,
    source: body.source || "website",
  });

  return NextResponse.json({
    ok: true,
    delivered: false,
    referenceId,
    message: `Submission validated (${referenceId}). Add NEXT_PUBLIC_WEB3FORMS_KEY in .env to enable live inbox dispatch to ${CONTACT_CONFIG.email}, or use Copy Brief / Email below.`,
  });
}
