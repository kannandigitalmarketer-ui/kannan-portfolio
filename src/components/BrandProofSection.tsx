"use client";

import { motion } from "framer-motion";
import { brands, impactHighlights, siteConfig } from "@/data/portfolio";
import { useInView } from "@/hooks/useAnimations";

export function BrandProofSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section
      id="about"
      className="relative section-space"
      style={{ background: "var(--color-bg-secondary)" }}
    >
      <div ref={ref} className="container-shell">
        {/* Unified Accessible Brand Strip */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <span className="eyebrow">— Brands &amp; Institutions Served</span>
            <span className="text-xs text-[var(--color-text-muted)]">
              Education · Jewellery · Finance · Tech · Apparel
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] py-4">
            <div className="flex w-max animate-marquee items-center gap-4 px-4">
              {[...brands, ...brands].map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  aria-label={`${brand.name} (${brand.sector})`}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] shrink-0 hover:border-[var(--color-border-hover)] transition-colors"
                >
                  <span
                    className="w-8 h-8 rounded-lg bg-[rgba(212,175,122,0.12)] border border-[rgba(212,175,122,0.25)] text-[var(--color-accent-light)] text-[11px] font-bold flex items-center justify-center"
                    style={{ fontFamily: "var(--font-mono)" }}
                    aria-hidden="true"
                  >
                    {brand.badge}
                  </span>
                  <div className="leading-tight">
                    <div className="text-sm font-semibold text-white whitespace-nowrap">
                      {brand.name}
                    </div>
                    <div className="text-[11px] text-[var(--color-text-muted)] whitespace-nowrap">
                      {brand.sector}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* About Split — Single Executive Card (No Duplicate Portrait Repetition) */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="surface-card p-7">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ecd1a8] via-[#d4af7a] to-[#8a683a] text-[#07080c] flex items-center justify-center font-display font-extrabold text-2xl shrink-0 shadow-lg">
                  KS
                </div>
                <div>
                  <h2
                    className="text-xl font-bold text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {siteConfig.personName}
                  </h2>
                  <p className="text-sm text-[var(--color-accent)]">
                    {siteConfig.role}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                    {siteConfig.location}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-[var(--color-text-secondary)] border-t border-[rgba(255,255,255,0.08)] pt-5">
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--color-text-muted)]">Experience</span>
                  <span className="text-white font-medium">4+ Years (In-House &amp; Freelance)</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--color-text-muted)]">Education</span>
                  <span className="text-white font-medium">MBA Marketing (Pursuing) · B.Com</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--color-text-muted)]">Languages</span>
                  <span className="text-white font-medium text-right">Tamil · English · Telugu</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <span className="eyebrow block mb-3">— About Me</span>
            <h2 className="section-title text-white mb-5">
              Strategy is the foundation.{" "}
              <span className="gradient-gold">Creative execution is the multiplier.</span>
            </h2>
            <p className="text-base text-[var(--color-text-secondary)] mb-4 leading-relaxed">
              Most businesses waste ad spend because media buying and creative production operate
              in silos. Since 2022, I&apos;ve bridged both—planning the acquisition funnel,
              producing high-converting posters and Reels, and optimizing every campaign weekly
              inside Meta Ads Manager, Google Ads, and GA4.
            </p>
            <p className="text-base text-[var(--color-text-secondary)] mb-7 leading-relaxed">
              Currently leading digital marketing for the{" "}
              <strong className="text-white font-medium">Ebenezer Group of Institutions</strong>{" "}
              in Bangalore while partnering with select businesses across 8+ industries.
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  num: "01",
                  title: "Pipeline Over Vanity",
                  desc: "Every campaign maps to real inquiries, store visits, or qualified conversations.",
                },
                {
                  num: "02",
                  title: "In-House Creative Speed",
                  desc: "Posters, ad hooks, and Reels produced rapidly to beat creative fatigue.",
                },
                {
                  num: "03",
                  title: "Clean Attribution",
                  desc: "UTM governance, Pixel/CAPI, and Search Console visibility from click to lead.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.num}
                  className="p-4 rounded-xl bg-[rgba(255,255,255,0.025)] border border-[rgba(255,255,255,0.07)]"
                >
                  <span
                    className="text-xs text-[var(--color-accent)] block mb-1.5"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {pillar.num}
                  </span>
                  <h3
                    className="text-sm font-bold text-white mb-1"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Verified Impact Proof Cards */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <span className="eyebrow block mb-2">— Verified Proof</span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Impact Across Institutions, Brands &amp; Cohorts
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {impactHighlights.map((item) => (
              <div key={item.title} className="surface-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {item.tag}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[rgba(52,211,153,0.1)] text-[var(--color-emerald)] border border-[rgba(52,211,153,0.22)]">
                      {item.metric}
                    </span>
                  </div>
                  <h3
                    className="text-lg font-bold text-white mb-2"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
