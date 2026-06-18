import { NextResponse } from "next/server";

/**
 * Unified form handler for membership, contact, partnership, volunteer and
 * donation-intent submissions (PRD FR-04, FR-06, FR-07).
 *
 * In production this would persist to a datastore + dispatch transactional
 * email (Brevo/Mailchimp) and route by inquiry type. Here we validate,
 * apply honeypot anti-spam, and acknowledge.
 */

const REQUIRED: Record<string, string[]> = {
  membership: ["fullName", "email", "country"],
  contact: ["name", "email", "message"],
  partner: ["organization", "contactName", "email"],
  volunteer: ["fullName", "email", "role"],
  newsletter: ["email"],
  donate: ["amount", "email"],
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let data: Record<string, string>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field (FR-06).
  if (data._gotcha) {
    return NextResponse.json({ ok: true });
  }

  const type = String(data.formType || "");
  const required = REQUIRED[type];
  if (!required) {
    return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 400 });
  }

  const missing = required.filter((f) => !String(data[f] || "").trim());
  if (missing.length) {
    return NextResponse.json(
      { ok: false, error: `Please fill in: ${missing.join(", ")}.` },
      { status: 422 }
    );
  }

  if (data.email && !emailRe.test(data.email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 422 }
    );
  }

  // Simulate downstream processing latency.
  await new Promise((r) => setTimeout(r, 600));

  // eslint-disable-next-line no-console
  console.log(`[YEGT] ${type} submission:`, data);

  const messages: Record<string, string> = {
    membership: "Welcome to the movement! Check your inbox to confirm your membership.",
    contact: "Thanks for reaching out — our team will respond within 2 business days.",
    partner: "Thank you. Our partnerships team will be in touch shortly.",
    volunteer: "Thank you for volunteering! We'll match you with an opportunity soon.",
    newsletter: "Almost there — confirm your subscription via the email we just sent.",
    donate: "Thank you for your generosity. Redirecting you to secure checkout…",
  };

  return NextResponse.json({ ok: true, message: messages[type] });
}
