"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/Button";

export const serviceOptions = [
  { value: "security", label: "Security review & fixes (3–5 day audit)" },
  { value: "project", label: "Website or web app build (fixed scope)" },
  { value: "outsourcing", label: "Dedicated engineering team (monthly)" },
  { value: "consulting", label: "Architecture & pre-build blueprint" },
  { value: "media", label: "Short-form clipping & distribution" },
] as const;

const budgetOptions = [
  "Not sure yet / Let's discuss",
  "Under $3,000",
  "$3,000 - $10,000",
  "$10,000 - $25,000",
  "$25,000+",
] as const;

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

/** Accessible contact intake form wired to POST /api/contact with clear loading, error, and success states. */
export function ContactForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const service =
    selectedService ??
    (initialServiceParam &&
    serviceOptions.some((opt) => opt.value === initialServiceParam)
      ? initialServiceParam
      : "consulting");
  const [budget, setBudget] = useState<string>(budgetOptions[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});
    setServerError(null);

    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message =
        "Please include a few words about what you need (at least 10 characters).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          service,
          budget,
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(
          data.error ??
            "We could not submit your message. Please email info@umavmedia.com directly."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError(
        "Network error while sending your message. Please try again or email info@umavmedia.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-xl border border-tint-strong bg-tint p-8 sm:p-10"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-brand border border-tint-strong">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-5 font-heading text-2xl font-semibold text-ink">
          Message received
        </h2>
        <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
          Thanks, {name.trim()}. A senior member of our team will review your note
          and reply to <span className="font-medium text-ink">{email.trim()}</span>{" "}
          within one business day.
        </p>
        <p className="mt-4 text-sm text-ink-muted">
          Need to add files or follow up right away? Email{" "}
          <a
            href="mailto:info@umavmedia.com"
            className="font-medium text-brand hover:underline"
          >
            info@umavmedia.com
          </a>
          .
        </p>
        <div className="mt-6">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setCompany("");
              setMessage("");
            }}
          >
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-[0_1px_2px_rgba(20,22,26,0.04)] space-y-5"
    >
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot field hidden from assistive tech and visual layout */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-ink"
          >
            Name <span className="text-brand">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-lg border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-brand focus:bg-surface"
          />
          {fieldErrors.name && (
            <p id="contact-name-error" className="mt-1 text-xs text-red-700">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-ink"
          >
            Work email <span className="text-brand">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-lg border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-brand focus:bg-surface"
          />
          {fieldErrors.email && (
            <p id="contact-email-error" className="mt-1 text-xs text-red-700">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-medium text-ink"
          >
            Company or channel
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name or URL"
            className="mt-1.5 w-full rounded-lg border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-brand focus:bg-surface"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-medium text-ink"
          >
            What do you need? <span className="text-brand">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setSelectedService(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface"
          >
            {serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-budget"
          className="block text-sm font-medium text-ink"
        >
          Rough budget
        </label>
        <select
          id="contact-budget"
          name="budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface"
        >
          {budgetOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-ink"
        >
          Project or request details <span className="text-brand">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "contact-message-error" : undefined
          }
          placeholder="Tell us what you are building, reviewing, or looking to distribute, along with any target timeline."
          className="mt-1.5 w-full rounded-lg border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-brand focus:bg-surface resize-y"
        />
        {fieldErrors.message && (
          <p id="contact-message-error" className="mt-1 text-xs text-red-700">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
        >
          {isSubmitting ? "Sending..." : "Send message"}
        </Button>
        <p className="text-xs text-ink-subtle">
          Or email{" "}
          <a
            href="mailto:info@umavmedia.com"
            className="font-medium text-brand hover:underline"
          >
            info@umavmedia.com
          </a>
        </p>
      </div>
    </form>
  );
}
