"use client";

import { useState, FormEvent } from "react";
import { services, siteConfig } from "@/data/portfolio";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: services[0].title,
    budget: "₹25,000 – ₹75,000 / month",
    message: "",
    website: "", // honeypot
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.website.trim().length > 0) return;
    setSubmitted(true);
  };

  const whatsappSummaryUrl = `https://wa.me/919360435632?text=${encodeURIComponent(
    `Hi Kannan, I'm ${formData.name || "interested in growth marketing"}.\nService: ${
      formData.service
    }\nBudget/Scope: ${formData.budget}\nGoal: ${formData.message || "Looking to scale leads."}`
  )}`;

  const mailtoSummaryUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Growth Inquiry — ${formData.service} (${formData.name || "New Lead"})`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\nBudget: ${formData.budget}\n\nGoal:\n${formData.message}`
  )}`;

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
            <span className="eyebrow block mb-3">— Start a Conversation</span>
            <h2 className="section-title text-white mb-5">
              Have a Growth Goal?{" "}
              <span className="gradient-gold">Let&apos;s Build the Funnel.</span>
            </h2>
            <p className="text-base text-[var(--color-text-secondary)] leading-relaxed mb-8">
              Whether you need admissions/lead generation, a Meta &amp; Google Ads overhaul, or
              a hands-on digital marketing leader, reach out directly and I&apos;ll reply
              within 24 hours.
            </p>

            <div className="space-y-3.5 mb-7">
              <a
                href={`mailto:${siteConfig.email}`}
                className="surface-card p-4 flex items-center justify-between gap-4 block group"
              >
                <div>
                  <span
                    className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-muted)] block"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Email
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-[var(--color-accent)] transition-colors">
                    {siteConfig.email}
                  </span>
                </div>
                <span className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)]">
                  ↗
                </span>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="surface-card p-4 flex items-center justify-between gap-4 block group"
              >
                <div>
                  <span
                    className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-muted)] block"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Phone
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-[var(--color-accent)] transition-colors">
                    {siteConfig.phone}
                  </span>
                </div>
                <span className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)]">
                  ↗
                </span>
              </a>

              <div className="surface-card p-4">
                <span
                  className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-muted)] block"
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
              Chat Directly on WhatsApp →
            </a>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7 surface-card p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-12 h-12 rounded-full bg-[rgba(52,211,153,0.15)] border border-[rgba(52,211,153,0.35)] text-[var(--color-emerald)] flex items-center justify-center mx-auto text-xl">
                  ✓
                </div>
                <h3
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Brief Prepared for Kannan
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] max-w-md mx-auto">
                  Send your pre-filled inquiry in one click via WhatsApp or Email so it lands
                  immediately in Kannan&apos;s inbox.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold"
                  >
                    Send via WhatsApp ↗
                  </a>
                  <a href={mailtoSummaryUrl} className="btn-ghost">
                    Open Email Draft ↗
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-[var(--color-text-muted)] hover:text-white underline cursor-pointer pt-2"
                >
                  Edit inquiry details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-[rgba(255,255,255,0.08)]">
                  <h3
                    className="text-lg font-bold text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Request a Growth Audit or Campaign Proposal
                  </h3>
                  <span
                    className="text-[11px] text-[var(--color-emerald)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    &lt; 24h reply
                  </span>
                </div>

                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.12)] text-sm text-white placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.12)] text-sm text-white placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 98XXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.12)] text-sm text-white placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                      Focus Area
                    </label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0D1017] border border-[rgba(255,255,255,0.12)] text-sm text-white focus:outline-none focus:border-[var(--color-accent)]"
                    >
                      {services.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Full-Time / Leadership Opportunity">
                        Full-Time / Leadership Opportunity
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-budget" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                    Monthly Ad Budget / Engagement Scope
                  </label>
                  <select
                    id="contact-budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0D1017] border border-[rgba(255,255,255,0.12)] text-sm text-white focus:outline-none focus:border-[var(--color-accent)]"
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
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                    Project Goal or Challenge *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Share your target audience, current channels, or growth targets..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.12)] text-sm text-white placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button type="submit" className="btn-gold">
                    Prepare &amp; Send Inquiry →
                  </button>
                  <span className="text-xs text-[var(--color-text-muted)]">
                    Direct, confidential response from Kannan S.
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
