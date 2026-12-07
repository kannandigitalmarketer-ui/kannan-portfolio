"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { heroMetrics, siteConfig } from "@/data/portfolio";
import { useCountUp, useInView } from "@/hooks/useAnimations";

function MetricTile({
  value,
  suffix,
  label,
  shouldStart,
}: {
  value: number;
  suffix: string;
  label: string;
  shouldStart: boolean;
}) {
  const count = useCountUp(value, 1600, shouldStart);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)]">
      <div
        className="text-2xl sm:text-3xl font-extrabold gradient-gold leading-none"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {count}
        {suffix}
      </div>
      <div className="text-xs text-[var(--color-text-muted)] mt-2 leading-snug">
        {label}
      </div>
    </div>
  );
}

export function HeroSection() {
  const { ref: metricsRef, isInView: metricsVisible } = useInView(0.1);

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 82% 18%, rgba(212,175,122,0.12) 0%, transparent 45%), radial-gradient(circle at 12% 75%, rgba(52,211,153,0.06) 0%, transparent 40%), var(--color-bg-primary)",
      }}
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="container-shell relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Positioning Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[rgba(212,175,122,0.28)] bg-[rgba(212,175,122,0.08)] mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--color-emerald)] animate-pulse" />
              <span
                className="text-[11px] tracking-[0.14em] uppercase text-[var(--color-accent-light)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Kannan Digital · Bangalore, India
              </span>
            </div>

            <h1 className="display-title text-white mb-6">
              Performance Marketing Built for{" "}
              <span className="gradient-gold">Measurable Pipeline.</span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--color-text-secondary)] max-w-2xl mb-8 leading-relaxed">
              I&apos;m <strong className="text-white font-semibold">Kannan S</strong>, a Digital
              Marketing Manager partnering with educational institutions, retail brands, and
              growth-stage businesses to turn ad spend and creative into qualified leads.
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <Link href="/#contact" className="btn-gold">
                Book a Growth Audit
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/#work" className="btn-ghost">
                Explore Case Studies
                <span aria-hidden="true">↓</span>
              </Link>
              <a
                href="#experience"
                className="text-xs sm:text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] underline underline-offset-4 px-2 py-2 transition-colors"
              >
                Experience &amp; Credentials
              </a>
            </div>

            {/* Channel Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span
                className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-muted)] mr-2"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Core Stack:
              </span>
              {["Meta Ads", "Google Search", "Local SEO & GBP", "Reels & Ad Creatives", "GA4 Attribution"].map(
                (item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full text-xs border border-[rgba(255,255,255,0.09)] bg-[rgba(255,255,255,0.025)] text-[var(--color-text-secondary)]"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right Column: Campaign Command Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="surface-card p-6 sm:p-7 relative overflow-hidden">
              <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-[rgba(255,255,255,0.08)]">
                <div>
                  <span
                    className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-accent)] block"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Verified Track Record
                  </span>
                  <h2
                    className="text-lg font-bold text-white mt-1"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Growth &amp; Campaign Snapshot
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[rgba(52,211,153,0.12)] text-[var(--color-emerald)] border border-[rgba(52,211,153,0.25)]">
                  Active · 2026
                </span>
              </div>

              {/* Metrics Grid */}
              <div ref={metricsRef} className="grid grid-cols-2 gap-3 mb-5">
                {heroMetrics.map((metric) => (
                  <MetricTile
                    key={metric.label}
                    value={metric.value}
                    suffix={metric.suffix}
                    label={metric.label}
                    shouldStart={metricsVisible}
                  />
                ))}
              </div>

              {/* Highlighted Active Role & Contact Quick-Row */}
              <div className="p-4 rounded-xl bg-[rgba(212,175,122,0.06)] border border-[rgba(212,175,122,0.18)] flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--color-text-muted)]">Current Role</span>
                  <span
                    className="text-[var(--color-accent-light)] font-medium"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Bangalore
                  </span>
                </div>
                <p className="text-sm font-semibold text-white">
                  Digital Marketing Manager — Ebenezer Group of Institutions
                </p>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Also open for select freelance retainers, campaign audits &amp; training workshops.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
