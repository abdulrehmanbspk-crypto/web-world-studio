import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: { email?: string };
  try {
    body = (await req.json()) as { email?: string };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }

  const email = body.email?.trim() || "";
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "hello@webworldstudio.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  if (resendKey) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject: `New Newsletter Subscriber: ${email}`,
          text: `New dispatch signup from webworldstudio.com:\nEmail: ${email}`,
        }),
      });
    } catch (err) {
      console.error("[newsletter] Resend error:", err);
    }
  } else {
    console.info("[newsletter] Signup recorded:", email);
  }

  return NextResponse.json({
    ok: true,
    message: resendKey
      ? "Subscribed! Watch your inbox for our next studio dispatch."
      : "Email validated & noted. Connect RESEND_API_KEY on Vercel to automate live dispatch emails.",
  });
}
