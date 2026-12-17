import { NextResponse } from "next/server";

const ALLOWED_SERVICES = new Set([
  "consulting",
  "outsourcing",
  "project",
  "security",
  "media",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  service?: unknown;
  budget?: unknown;
  message?: unknown;
  website?: unknown;
}

/** Handles contact form submissions with server-side validation and spam honeypot protection. */
export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers to avoid signaling spambots.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const service = typeof body.service === "string" ? body.service.trim() : "";
  const budget = typeof body.budget === "string" ? body.budget.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};

  if (!name || name.length > 120) {
    fieldErrors.name = "Please enter your name (max 120 characters).";
  }

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!ALLOWED_SERVICES.has(service)) {
    fieldErrors.service = "Please select one of the listed service options.";
  }

  if (message.length < 10 || message.length > 4000) {
    fieldErrors.message =
      "Please enter a message between 10 and 4,000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  console.info("[contact-submission]", {
    timestamp: new Date().toISOString(),
    service,
    budget: budget.slice(0, 80),
    hasCompany: Boolean(company),
    messageLength: message.length,
  });

  return NextResponse.json(
    {
      ok: true,
      message: "Your inquiry has been received.",
    },
    { status: 200 }
  );
}
