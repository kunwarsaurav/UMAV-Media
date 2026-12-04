import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RECIPIENT_EMAIL = "pandeyashim000@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const company = String(body.company ?? "").trim();
    const audience = String(body.audience ?? "").trim();
    const budget = String(body.budget ?? "").trim();
    const message = String(body.message ?? "").trim();
    const contentType = String(body.contentType ?? "").trim();
    const monthlyHours = body.monthlyHours ? String(body.monthlyHours) : "";
    const platforms = Array.isArray(body.platforms)
      ? body.platforms.map((p: unknown) => String(p)).join(", ")
      : "";

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured on the server. Set SMTP_USER and SMTP_PASS in .env.local.",
        },
        { status: 500 }
      );
    }

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const textLines = [
      `New Campaign Plan Request from ${name}`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Company / Channel: ${company || "N/A"}`,
      `Audience Size: ${audience || "N/A"}`,
      `Estimated Monthly Budget: ${budget || "N/A"}`,
      `Content Format: ${contentType || "N/A"}`,
      `Content Raw Volume: ${monthlyHours ? `${monthlyHours} Hours/Mo` : "N/A"}`,
      `Syndication Targets: ${platforms || "N/A"}`,
      "",
      "Growth Focus / Message:",
      message || "N/A",
    ];

    const html = `
      <h2>New Campaign Plan Request</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px; font-family: sans-serif;">
        <tr><td style="padding: 6px 0; font-weight: bold;">Name:</td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Company / Channel:</td><td>${escapeHtml(company || "N/A")}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Audience Size:</td><td>${escapeHtml(audience || "N/A")}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Estimated Monthly Budget:</td><td>${escapeHtml(budget || "N/A")}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Content Format:</td><td>${escapeHtml(contentType || "N/A")}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Content Raw Volume:</td><td>${escapeHtml(monthlyHours ? `${monthlyHours} Hours/Mo` : "N/A")}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Syndication Targets:</td><td>${escapeHtml(platforms || "N/A")}</td></tr>
      </table>
      <h3>Growth Focus / Message</h3>
      <p style="white-space: pre-wrap; font-family: sans-serif;">${escapeHtml(message || "N/A")}</p>
    `;

    await transporter.sendMail({
      from: `"UMAV Media Contact" <${smtpUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `New Campaign Plan Request from ${name}`,
      text: textLines.join("\n"),
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
