import { NextResponse } from "next/server";
import { CONTACT_CONFIG } from "@/config/contact";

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

  const web3formsKey =
    process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ||
    process.env.VITE_WEB3FORMS_KEY?.trim() ||
    "";

  if (web3formsKey) {
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject: `New Dispatch Subscriber: ${email}`,
          from_name: "Web World Studio Dispatch",
          email,
          message: `New studio dispatch subscription from ${CONTACT_CONFIG.displayDomain}: ${email}`,
        }),
      });
    } catch (err) {
      console.error("[newsletter] Web3Forms error:", err);
    }
  } else {
    console.info("[newsletter] Signup recorded:", email);
  }

  return NextResponse.json({
    ok: true,
    message: web3formsKey
      ? "Subscribed! Watch your inbox for our next studio dispatch."
      : `Email validated & noted. Add NEXT_PUBLIC_WEB3FORMS_KEY in .env to deliver signups to ${CONTACT_CONFIG.email}.`,
  });
}
