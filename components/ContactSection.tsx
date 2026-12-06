"use client";

import { useState, type FormEvent } from "react";
import { brand } from "@/lib/brand";
import { contact, getWhatsAppLink } from "@/lib/contact";
import { SparkleStar, WhatsAppIcon } from "./MysticIcons";

const interestOptions = [
  "Tarot Reading",
  "Scented Candles",
  "Bracelets",
  "Other",
] as const;

interface FormState {
  name: string;
  phone: string;
  interest: (typeof interestOptions)[number];
  preferredDateTime: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  phone: "",
  interest: "Tarot Reading",
  preferredDateTime: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmittedUrl(null);

    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, "");
    if (digitsOnly.length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (!trimmedMessage) {
      setError("Please enter a short message about what you are looking for.");
      return;
    }

    const lines = [
      `Hello ${brand.name},`,
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Interested in: ${form.interest}`,
    ];

    if (form.preferredDateTime.trim()) {
      lines.push(`Preferred Date & Time: ${form.preferredDateTime.trim()}`);
    }

    lines.push(`Message: ${trimmedMessage}`);

    const url = getWhatsAppLink(lines.join("\n"));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[360px] w-[640px] -translate-x-1/2 rounded-full bg-brand-start/18 blur-[130px]"
      />

      <div className="mx-auto max-w-6xl">
        {/* Heading & Subtext */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-gold uppercase">
            <SparkleStar className="h-3 w-3" />
            <span>Connect With Us</span>
            <SparkleStar className="h-3 w-3" />
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide text-foreground sm:text-4xl">
            Book Your Reading or Place an Order
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Message us and we&apos;ll reply within a few hours.
          </p>
        </div>

        {/* Two Columns */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={getWhatsAppLink(
                `Hello ${brand.name}, I would like to book a reading or place an order.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mystic-card flex items-start gap-4 rounded-2xl p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-background/80 text-gold">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-foreground">
                  WhatsApp
                </p>
                <p className="mt-0.5 text-sm text-gold">
                  {contact.whatsappDisplay}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Click to chat directly on WhatsApp
                </p>
              </div>
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="mystic-card flex items-start gap-4 rounded-2xl p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-background/80 text-gold">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <div>
                <p className="font-display text-base font-semibold text-foreground">
                  Email
                </p>
                <p className="mt-0.5 text-sm text-gold">{contact.email}</p>
                <p className="mt-1 text-xs text-muted">
                  For custom orders &amp; collaborations
                </p>
              </div>
            </a>

            <div className="mystic-card flex items-start gap-4 rounded-2xl p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-background/80 text-gold">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <div>
                <p className="font-display text-base font-semibold text-foreground">
                  Hours
                </p>
                <p className="mt-0.5 text-sm text-foreground/90">
                  {contact.hours}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Online readings &amp; order support
                </p>
              </div>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="rounded-2xl border border-gold/30 bg-card p-6 shadow-[0_18px_50px_-16px_rgba(109,40,217,0.4)] sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium tracking-wider text-muted uppercase"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-background/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium tracking-wider text-muted uppercase"
                  >
                    Phone *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="+91 98765 43210"
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-background/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block text-xs font-medium tracking-wider text-muted uppercase"
                  >
                    I&apos;m interested in
                  </label>
                  <select
                    id="contact-interest"
                    value={form.interest}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        interest: e.target.value as FormState["interest"],
                      }))
                    }
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-background/80 px-4 py-3 text-sm text-foreground focus:border-gold focus:outline-none"
                  >
                    {interestOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-datetime"
                    className="block text-xs font-medium tracking-wider text-muted uppercase"
                  >
                    Preferred date &amp; time{" "}
                    <span className="normal-case text-muted/70">(optional)</span>
                  </label>
                  <input
                    id="contact-datetime"
                    type="text"
                    value={form.preferredDateTime}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        preferredDateTime: e.target.value,
                      }))
                    }
                    placeholder="e.g. Tomorrow, 6:00 PM"
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-background/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium tracking-wider text-muted uppercase"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share your question, candle scent, or crystal bracelet preference..."
                  className="mt-2 w-full rounded-xl border border-gold/25 bg-background/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-400/40 bg-rose-950/40 px-4 py-2.5 text-xs text-rose-200"
                >
                  {error}
                </p>
              )}

              {submittedUrl && (
                <div
                  role="status"
                  className="rounded-xl border border-gold/55 bg-gold/10 px-4 py-3 text-xs text-gold"
                >
                  <p className="font-medium">
                    Your enquiry is ready — opening WhatsApp now.
                  </p>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block underline hover:opacity-80"
                  >
                    Click here if WhatsApp did not open automatically
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="gold-gradient inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide text-background shadow-[0_10px_28px_rgba(212,175,55,0.32)] transition-all hover:scale-[1.01] hover:shadow-[0_14px_36px_rgba(212,175,55,0.48)]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Send on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
