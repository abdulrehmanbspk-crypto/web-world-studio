import { NextResponse } from "next/server";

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
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "hello@webworldstudio.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  const subject = `New Quote Request [${referenceId}] — ${name}${body.company ? ` (${body.company})` : ""}`;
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
      "Services:",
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

  // If Resend is configured on Vercel, send a real email immediately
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

      if (!resendRes.ok) {
        console.error(
          "[contact] Resend error:",
          resendRes.status,
          await resendRes.text()
        );
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email delivery service returned an error. Please use the Email or WhatsApp option below to send your brief directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        referenceId,
        message: `Brief received (${referenceId}). We sent a copy to our studio desk and will reply within 1 business day.`,
      });
    } catch (err) {
      console.error("[contact] Resend network error:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to reach email service. Please send your prepared summary via Email or WhatsApp below.",
        },
        { status: 502 }
      );
    }
  }

  // Transparent fallback when RESEND_API_KEY is not yet configured in Vercel env
  console.info("[contact] Inquiry captured (email provider not configured):", {
    referenceId,
    name,
    email,
    source: body.source || "website",
    serviceCount: body.selectedServices?.length ?? 0,
  });

  return NextResponse.json({
    ok: true,
    delivered: false,
    referenceId,
    message: `Brief validated & logged (${referenceId}). Direct email dispatch isn't connected on this deployment yet — use the one-click Email, WhatsApp, or Copy Summary button below to deliver it immediately.`,
  });
}
