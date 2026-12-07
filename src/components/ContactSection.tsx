"use client";

import { useState, FormEvent } from "react";
import { services, siteConfig } from "@/data/portfolio";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: services[0].title,
    budget: "₹25,000 – ₹75,000 / month",
    message: "",
    botcheck: "",
  });

  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (name.length < 2) {
      setSubmitState({
        status: "error",
        message: "Please enter your full name (at least 2 characters).",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubmitState({
        status: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (message.length < 10) {
      setSubmitState({
        status: "error",
        message: "Please share your project details (at least 10 characters).",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
      } | null;

      if (!response.ok || !result?.ok) {
        setSubmitState({
          status: "error",
          message:
            result?.error ||
            "Submission failed. Please try again or contact Kannan directly via WhatsApp or email.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message: result.message || "Your enquiry has been delivered successfully.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: services[0].title,
        budget: "₹25,000 – ₹75,000 / month",
        message: "",
        botcheck: "",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your enquiry. Please contact Kannan directly via WhatsApp or email.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative section-space"
      style={{ background: "var(--color-bg-primary)" }}
    >
      <div className="container-shell">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5">
            <span className="eyebrow block mb-3">— Contact</span>
            <h2 className="section-title text-white mb-5">
              Ready to Build{" "}
              <span className="gradient-gold">Measurable Growth?</span>
            </h2>
            <p className="text-base text-[var(--color-text-secondary)] leading-relaxed mb-8">
              Share your goals, budget range, and timeline—or message directly on WhatsApp for
              a fast response from Kannan S.
            </p>

            <div className="space-y-3.5 mb-7">
              <a
                href={`mailto:${siteConfig.email}`}
                className="surface-card p-4 flex items-center justify-between gap-4 group"
              >
                <div>
                  <span
                    className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] block"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Email
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-[var(--color-accent)] transition-colors break-all">
                    {siteConfig.email}
                  </span>
                </div>
                <span className="text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent)] shrink-0">
                  ↗
                </span>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="surface-card p-4 flex items-center justify-between gap-4 group"
              >
                <div>
                  <span
                    className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] block"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Phone
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-[var(--color-accent)] transition-colors">
                    {siteConfig.phone}
                  </span>
                </div>
                <span className="text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent)] shrink-0">
                  ↗
                </span>
              </a>

              <div className="surface-card p-4">
                <span
                  className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] block"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  Location
                </span>
                <span className="text-sm font-semibold text-white">
                  {siteConfig.location}
                </span>
              </div>
            </div>

            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full sm:w-auto"
            >
              Connect on WhatsApp ↗
            </a>
          </div>

          {/* Right Lead Enquiry Form (Web3Forms) */}
          <div className="lg:col-span-7 surface-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[rgba(255,255,255,0.08)]">
              <h3
                className="text-lg sm:text-xl font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Send a Growth Enquiry
              </h3>
              <span
                className="text-[11px] text-[var(--color-accent)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Web3Forms Ready · Awaiting Access Key
              </span>
            </div>

            {submitState.status === "success" ? (
              <div
                role="status"
                className="p-6 rounded-2xl bg-[rgba(52,211,153,0.1)] border border-[rgba(52,211,153,0.3)] text-center space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-[rgba(52,211,153,0.18)] text-[var(--color-emerald)] flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <h4
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Enquiry Delivered
                </h4>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {submitState.message}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitState({ status: "idle" })}
                  className="btn-ghost !py-2 !px-4 !text-xs"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Spam honeypot */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  checked={Boolean(formData.botcheck)}
                  onChange={(e) =>
                    setFormData({ ...formData, botcheck: e.target.checked ? "1" : "" })
                  }
                  className="hidden"
                  aria-hidden="true"
                />

                {submitState.status === "error" && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-[rgba(239,68,68,0.12)] border border-[rgba(239,68,68,0.35)] text-sm text-red-200 space-y-2"
                  >
                    <p>{submitState.message}</p>
                    <div className="flex flex-wrap gap-3 text-xs">
                      <a
                        href={siteConfig.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-[var(--color-accent)]"
                      >
                        Message on WhatsApp ↗
                      </a>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="underline text-[var(--color-accent)]"
                      >
                        Email {siteConfig.email} ↗
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#08090B] border border-[rgba(255,255,255,0.14)] text-sm text-white placeholder:text-[rgba(165,165,165,0.55)] focus:outline-none focus:border-[var(--color-accent)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#08090B] border border-[rgba(255,255,255,0.14)] text-sm text-white placeholder:text-[rgba(165,165,165,0.55)] focus:outline-none focus:border-[var(--color-accent)]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98XXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#08090B] border border-[rgba(255,255,255,0.14)] text-sm text-white placeholder:text-[rgba(165,165,165,0.55)] focus:outline-none focus:border-[var(--color-accent)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#08090B] border border-[rgba(255,255,255,0.14)] text-sm text-white focus:outline-none focus:border-[var(--color-accent)]"
                    >
                      {services.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Full-Time Role / Consultation">
                        Full-Time Role / Consultation
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5"
                  >
                    Monthly Budget
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#08090B] border border-[rgba(255,255,255,0.14)] text-sm text-white focus:outline-none focus:border-[var(--color-accent)]"
                  >
                    <option value="₹25,000 – ₹75,000 / month">₹25,000 – ₹75,000 / month</option>
                    <option value="₹75,000 – ₹2,00,000 / month">₹75,000 – ₹2,00,000 / month</option>
                    <option value="₹2,00,000+ / month">₹2,00,000+ / month</option>
                    <option value="One-Time Audit / Training Workshop">
                      One-Time Audit / Training Workshop
                    </option>
                    <option value="Full-Time Role / Consultation">
                      Full-Time Role / Consultation
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Share your business, target audience, or campaign goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#08090B] border border-[rgba(255,255,255,0.14)] text-sm text-white placeholder:text-[rgba(165,165,165,0.55)] focus:outline-none focus:border-[var(--color-accent)] resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={submitState.status === "submitting"}
                    className="btn-gold disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitState.status === "submitting" ? "Sending Enquiry..." : "Send Enquiry →"}
                  </button>
                  <span className="text-xs text-[var(--color-text-secondary)]">
                    Web3Forms integration ready · Direct WhatsApp &amp; Email available
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
