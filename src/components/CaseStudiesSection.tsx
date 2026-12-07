"use client";

import { useState } from "react";
import Link from "next/link";
import { caseStudies } from "@/data/portfolio";

export function CaseStudiesSection() {
  const [expandedSlug, setExpandedSlug] = useState<string>(caseStudies[0].slug);

  return (
    <section
      id="case-studies"
      className="relative section-space"
      style={{ background: "var(--color-bg-secondary)" }}
    >
      <div className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="eyebrow block mb-3">— Case Studies</span>
            <h2 className="section-title text-white max-w-2xl">
              Strategy Breakdown.{" "}
              <span className="gradient-gold">Inside Every Campaign.</span>
            </h2>
          </div>
          <p className="text-sm text-[var(--color-text-secondary)] max-w-md">
            Expand any project below for client background, challenges, execution steps,
            platforms, and verified outcomes—or open its dedicated page.
          </p>
        </div>

        <div className="space-y-4">
          {caseStudies.map((study) => {
            const isOpen = expandedSlug === study.slug;

            return (
              <div key={study.slug} className="surface-card overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedSlug(isOpen ? "" : study.slug)}
                  className="w-full text-left p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="text-xs px-2.5 py-1 rounded-lg bg-[rgba(232,201,154,0.12)] border border-[rgba(232,201,154,0.28)] text-[var(--color-accent)] shrink-0 mt-0.5"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {study.num}
                    </span>
                    <div>
                      <h3
                        className="text-lg sm:text-xl font-bold text-white"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {study.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] mt-1">
                        {study.client} · {study.platforms.join(" · ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                    <span className="text-xs font-semibold text-[var(--color-accent)]">
                      {study.verifiedMetrics[0].value} {study.verifiedMetrics[0].label}
                    </span>
                    <span
                      className="w-8 h-8 rounded-full border border-white/15 text-white flex items-center justify-center text-sm"
                      aria-hidden="true"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-7 pb-6 sm:pb-7 pt-2 border-t border-[rgba(255,255,255,0.08)]">
                    <div className="grid lg:grid-cols-12 gap-6 pt-4">
                      <div className="lg:col-span-5 space-y-4 text-sm text-[var(--color-text-secondary)]">
                        <div>
                          <div className="text-xs uppercase tracking-wider text-[var(--color-accent)] mb-1" style={{ fontFamily: "var(--font-mono)" }}>
                            Client Background &amp; Objective
                          </div>
                          <p className="mb-2">{study.clientBackground}</p>
                          <p className="text-white/90">{study.objective}</p>
                        </div>
                        <div>
                          <div className="text-xs uppercase tracking-wider text-[var(--color-accent)] mb-1" style={{ fontFamily: "var(--font-mono)" }}>
                            Challenges
                          </div>
                          <p>{study.challenges}</p>
                        </div>
                      </div>

                      <div className="lg:col-span-7 space-y-4 text-sm text-[var(--color-text-secondary)]">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <div className="text-xs uppercase tracking-wider text-[var(--color-accent)] mb-2" style={{ fontFamily: "var(--font-mono)" }}>
                              Strategy
                            </div>
                            <ul className="space-y-1.5 text-xs sm:text-sm">
                              {study.strategy.map((s) => (
                                <li key={s} className="flex items-start gap-2">
                                  <span className="text-[var(--color-accent)]">•</span>
                                  <span>{s}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <div className="text-xs uppercase tracking-wider text-[var(--color-accent)] mb-2" style={{ fontFamily: "var(--font-mono)" }}>
                              Execution
                            </div>
                            <ul className="space-y-1.5 text-xs sm:text-sm">
                              {study.execution.map((ex) => (
                                <li key={ex} className="flex items-start gap-2">
                                  <span className="text-[var(--color-emerald)]">✓</span>
                                  <span>{ex}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.22)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="text-xs sm:text-sm text-white">
                            <strong className="text-[var(--color-emerald)]">Verified Results:</strong>{" "}
                            {study.resultNote}
                          </div>
                          <Link
                            href={`/work/${study.slug}`}
                            className="text-xs font-bold text-[var(--color-accent)] hover:underline shrink-0"
                          >
                            Open Full Page ↗
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
