export interface Web3FormsSubmitArgs {
  subject: string;
  name: string;
  email: string;
  message: string;
  extraFields?: Record<string, string>;
  honeypot?: string;
}

export interface SubmissionResult {
  ok: boolean;
  delivered: boolean;
  message: string;
}

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Submits form payloads directly to Web3Forms when NEXT_PUBLIC_WEB3FORMS_KEY
 * (or fallback public key) is set, otherwise posts to /api/contact so forms
 * validate cleanly and never crash when .env keys are still blank.
 */
export async function submitAgencyForm(
  args: Web3FormsSubmitArgs
): Promise<SubmissionResult> {
  if (args.honeypot && args.honeypot.trim().length > 0) {
    return { ok: true, delivered: false, message: "Submission ignored." };
  }

  const publicKey =
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() || "";

  if (publicKey) {
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: publicKey,
          subject: args.subject,
          from_name: "Web World Studio Website",
          name: args.name,
          email: args.email,
          replyto: args.email,
          botcheck: args.honeypot || "",
          message: args.message,
          ...args.extraFields,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        message?: string;
      };
      if (res.ok && data.success) {
        return {
          ok: true,
          delivered: true,
          message:
            "Submitted successfully. A copy has been dispatched to wws.webworldstudio@gmail.com and we will respond shortly.",
        };
      }
      return {
        ok: false,
        delivered: false,
        message:
          data.message || "Form delivery returned an error. Please try again.",
      };
    } catch {
      return {
        ok: false,
        delivered: false,
        message:
          "Network issue reaching Web3Forms. Please retry or send via email.",
      };
    }
  }

  // Fallback to server API route (handles server-side WEB3FORMS / RESEND keys or logs safely)
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: args.name,
        email: args.email,
        subject: args.subject,
        summaryText: args.message,
        notes: args.message,
        source: args.extraFields?.source || "website",
        ...args.extraFields,
      }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      delivered?: boolean;
      message?: string;
      error?: string;
    };
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        delivered: false,
        message:
          data.error || "Please check your name and email and try again.",
      };
    }
    return {
      ok: true,
      delivered: Boolean(data.delivered),
      message: data.message || "Submission validated.",
    };
  } catch {
    return {
      ok: false,
      delivered: false,
      message: "Network error submitting form. Please try again.",
    };
  }
}

