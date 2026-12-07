"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { caseStudies, CaseStudy } from "@/data/portfolio";
import { WorkVisualMockup } from "@/components/WorkVisualMockup";

const categories = [
  "All",
  "Paid Acquisition",
  "Brand & Reach",
  "SEO & Local",
  "Creative & Reels",
] as const;

export function WorkSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const filtered =
    activeCategory === "All"
      ? caseStudies
      : caseStudies.filter((item) => item.category === activeCategory);

  return (
    <section
      id="work"
      className="relative section-space"
      style={{ background: "var(--color-bg-secondary)" }}
    >
      <div className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="eyebrow block mb-3">— Selected Work &amp; Case Studies</span>
            <h2 className="section-title text-white max-w-2xl">
              Proof in Execution.{" "}
              <span className="gradient-gold">Campaigns That Scaled.</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter case studies">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[var(--color-accent)] text-[#07080c] font-bold"
                      : "bg-[rgba(255,255,255,0.03)] text-[var(--color-text-secondary)] border border-[rgba(255,255,255,0.09)] hover:border-[var(--color-border-hover)] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Case Study Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((study) => (
            <motion.article
              layout
              key={study.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="surface-card p-5 flex flex-col justify-between group"
            >
              <div>
                <div className="mb-4">
                  <WorkVisualMockup study={study} />
                </div>

                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-accent)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {study.num} · {study.category}
                  </span>
                  <span className="text-[11px] text-[var(--color-text-muted)]">
                    {study.industry}
                  </span>
                </div>

                <h3
                  className="text-lg font-bold text-white mb-1.5 group-hover:text-[var(--color-accent-light)] transition-colors"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {study.title}
                </h3>

                <p className="text-xs text-[var(--color-accent-light)]/90 font-medium mb-2.5">
                  {study.client}
                </p>

                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
                  {study.summary}
                </p>

                {/* Key Metrics Pills */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {study.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-2 rounded-lg bg-[rgba(255,255,255,0.025)] border border-[rgba(255,255,255,0.06)]"
                    >
                      <div
                        className="text-xs font-bold text-white truncate"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-[var(--color-text-muted)] truncate">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[rgba(255,255,255,0.07)] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  className="text-xs font-medium text-[var(--color-text-secondary)] hover:text-white cursor-pointer"
                >
                  Quick overview
                </button>
                <Link
                  href={`/work/${study.slug}`}
                  className="text-xs font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-light)] inline-flex items-center gap-1"
                >
                  Full case study <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Quick Preview Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStudy(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card bg-[#0D1017] max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span
                    className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Case Study {selectedStudy.num} · {selectedStudy.client}
                  </span>
                  <h3
                    className="text-2xl font-bold text-white mt-1"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {selectedStudy.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-full border border-white/15 text-white hover:border-[var(--color-accent)] flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="mb-5">
                <WorkVisualMockup study={selectedStudy} />
              </div>

              <div className="space-y-4 text-sm text-[var(--color-text-secondary)] mb-6">
                <div>
                  <h4 className="text-white font-semibold mb-1">Objective &amp; Challenge</h4>
                  <p>{selectedStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1.5">Channels &amp; Deliverables</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudy.channels.map((ch) => (
                      <span
                        key={ch}
                        className="px-2.5 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-white"
                      >
                        {ch}
                      </span>
                    ))}
                    {selectedStudy.deliverables.map((del) => (
                      <span
                        key={del}
                        className="px-2.5 py-1 rounded-full text-xs bg-[rgba(212,175,122,0.08)] border border-[rgba(212,175,122,0.2)] text-[var(--color-accent-light)]"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] text-[var(--color-emerald)]">
                  <strong>Outcome:</strong> {selectedStudy.outcomeNote}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  className="btn-ghost !py-2.5 !px-5 !text-xs"
                >
                  Close
                </button>
                <Link
                  href={`/work/${selectedStudy.slug}`}
                  className="btn-gold !py-2.5 !px-5 !text-xs"
                >
                  Read Full Case Study ↗
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
