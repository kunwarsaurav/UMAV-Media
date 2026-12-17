import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RECIPIENT_EMAIL = "pandeyashim000@gmail.com";

const SERVICE_LABELS: Record<string, string> = {
  consulting: "Software consulting",
  outsourcing: "Outsourcing / dedicated team",
  project: "Project delivery",
  security: "Security check",
  media: "Media & clipping",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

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

  const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
  const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;

  if (!smtpUser || !smtpPass) {
    console.error("Contact form: SMTP_USER / SMTP_PASS are not configured.");
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not send your message right now. Please email info@umavmedia.com directly.",
      },
      { status: 500 }
    );
  }

  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const serviceLabel = SERVICE_LABELS[service] ?? service;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });

    const rows: [string, string][] = [
      ["Name", name],
      ["Email", email],
      ["Company / channel", company || "N/A"],
      ["Service", serviceLabel],
      ["Budget", budget || "N/A"],
    ];

    await transporter.sendMail({
      from: `"UMAV Media Contact" <${smtpUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `New inquiry (${serviceLabel}) from ${name}`,
      text: [...rows.map(([k, v]) => `${k}: ${v}`), "", "Message:", message].join("\n"),
      html: `
        <h2>New website inquiry</h2>
        <table style="border-collapse: collapse; font-family: sans-serif;">
          ${rows
            .map(
              ([k, v]) =>
                `<tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">${escapeHtml(k)}:</td><td>${escapeHtml(v)}</td></tr>`
            )
            .join("")}
        </table>
        <h3>Message</h3>
        <p style="white-space: pre-wrap; font-family: sans-serif;">${escapeHtml(message)}</p>
      `,
    });
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not send your message right now. Please email info@umavmedia.com directly.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Your inquiry has been received.",
    },
    { status: 200 }
  );
}
