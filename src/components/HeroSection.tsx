"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroStats, siteConfig } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 82% 16%, rgba(232,201,154,0.11) 0%, transparent 45%), radial-gradient(circle at 12% 78%, rgba(201,164,107,0.07) 0%, transparent 42%), var(--color-bg-primary)",
      }}
    >
      {/* Subtle grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="container-shell relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Personal Branding, Portrait, Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            {/* Personal Identity Row with Original Photograph */}
            <div className="inline-flex items-center gap-3.5 p-1.5 pr-4 rounded-full border border-[rgba(232,201,154,0.28)] bg-[rgba(20,22,26,0.9)] mb-6">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[var(--color-accent)] shrink-0 bg-[#14161A]">
                <Image
                  src={siteConfig.avatarSrc}
                  alt="Kannan S — Founder of Kannan Digital"
                  fill
                  sizes="44px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="leading-tight">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <span>{siteConfig.brandName}</span>
                  <span className="text-[var(--color-accent)]">·</span>
                  <span className="text-[var(--color-accent)] font-medium">
                    {siteConfig.brandDescriptor}
                  </span>
                </div>
                <div
                  className="text-[11px] text-[var(--color-text-secondary)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {siteConfig.location}
                </div>
              </div>
            </div>

            <h1 className="display-title text-white mb-5">
              Performance Marketing That Turns Strategy Into{" "}
              <span className="gradient-gold">Measurable Growth.</span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--color-text-secondary)] max-w-2xl mb-8 leading-relaxed">
              I&apos;m <strong className="text-white font-semibold">Kannan S</strong>, a
              Digital Marketing Manager and Performance Marketing Specialist helping businesses
              grow through paid advertising, SEO, creative strategy and measurable lead
              generation.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <Link href="/#portfolio" className="btn-gold">
                Explore My Work <span aria-hidden="true">↓</span>
              </Link>
              <Link href="/#contact" className="btn-ghost">
                Book a Growth Audit <span aria-hidden="true">↗</span>
              </Link>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[var(--color-emerald)] hover:text-white transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[var(--color-emerald)]" />
                Connect on WhatsApp ↗
              </a>
            </div>

            {/* Positioning Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {["Meta Ads", "Google Ads", "SEO & GBP", "Creative Strategy", "Lead Generation"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs border border-[rgba(255,255,255,0.1)] bg-[rgba(20,22,26,0.75)] text-[var(--color-text-secondary)]"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right Side: Premium Campaign Performance Dashboard (Server-Rendered Real Metrics) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="surface-card p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[rgba(255,255,255,0.08)]">
                <div>
                  <span
                    className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-accent)] block"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Verified Track Record
                  </span>
                  <h2
                    className="text-lg font-bold text-white mt-0.5"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Campaign Performance Dashboard
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[rgba(52,211,153,0.12)] text-[var(--color-emerald)] border border-[rgba(52,211,153,0.25)] shrink-0">
                  Verified Data
                </span>
              </div>

              {/* Real Server-Rendered Figures (never zero placeholders) */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 rounded-2xl bg-[rgba(8,9,11,0.65)] border border-[rgba(255,255,255,0.08)]"
                  >
                    <div
                      className="text-2xl sm:text-3xl font-extrabold gradient-gold leading-none"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-white mt-2">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-[var(--color-text-secondary)] mt-1 leading-snug">
                      {stat.detail}
                    </div>
                  </div>
                ))}
              </div>

              {/* Verified Campaign Highlights Strip */}
              <div className="p-4 rounded-xl bg-[rgba(232,201,154,0.06)] border border-[rgba(232,201,154,0.2)] space-y-2.5">
                <div
                  className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-accent)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  Selected Verified Delivery
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[var(--color-text-secondary)]">Finance Lead Campaigns</span>
                    <span className="text-white font-semibold">5.1M+ Reach · 9.7M+ Imp.</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[var(--color-text-secondary)]">JMJ Jewellers (Salem)</span>
                    <span className="text-white font-semibold">3.3M+ Reach · 3.5M+ Imp.</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[var(--color-text-secondary)]">Wearz / Textile Retargeting</span>
                    <span className="text-white font-semibold">105K+ Reach · 121K+ Imp.</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
