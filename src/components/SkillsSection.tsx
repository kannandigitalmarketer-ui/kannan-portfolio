"use client";

import { useState } from "react";
import { toolkitCategories } from "@/data/portfolio";

export function SkillsSection() {
  const [activeId, setActiveId] = useState(toolkitCategories[0].id);
  const activeTab =
    toolkitCategories.find((item) => item.id === activeId) ?? toolkitCategories[0];

  return (
    <section
      id="skills"
      className="relative section-space"
      style={{ background: "var(--color-bg-secondary)" }}
    >
      <div className="container-shell">
        <div className="mb-10">
          <span className="eyebrow block mb-3">— Skills &amp; Tools</span>
          <h2 className="section-title text-white max-w-2xl">
            Performance Systems &amp;{" "}
            <span className="gradient-gold">Creative Execution Stack.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Category Switcher */}
          <div
            className="lg:col-span-4 flex flex-col gap-2.5"
            role="tablist"
            aria-label="Skills and tools categories"
          >
            {toolkitCategories.map((cat, idx) => {
              const selected = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(cat.id)}
                  className={`text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    selected
                      ? "bg-[rgba(232,201,154,0.11)] border-[rgba(232,201,154,0.48)] text-white"
                      : "bg-[rgba(8,9,11,0.55)] border-[rgba(255,255,255,0.08)] text-[var(--color-text-secondary)] hover:border-[rgba(255,255,255,0.2)] hover:text-white"
                  }`}
                >
                  <div>
                    <span
                      className={`text-[11px] block mb-1 ${
                        selected ? "text-[var(--color-accent)]" : "text-[var(--color-text-secondary)]"
                      }`}
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className="text-base font-bold"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {cat.label}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={selected ? "text-[var(--color-accent)]" : "text-white/30"}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Panel */}
          <div className="lg:col-span-8 surface-card p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <span
                className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent)] block mb-3"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {activeTab.label}
              </span>
              <h3
                className="text-2xl sm:text-3xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {activeTab.headline}
              </h3>
              <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed mb-7 max-w-2xl">
                {activeTab.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                {activeTab.items.map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-[rgba(8,9,11,0.6)] border border-[rgba(255,255,255,0.08)]"
                  >
                    <span className="text-[var(--color-emerald)] text-sm" aria-hidden="true">
                      ✓
                    </span>
                    <span className="text-sm font-medium text-white">{tool}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[rgba(255,255,255,0.08)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--color-text-secondary)]">
              <span>Applied across 60+ live campaigns</span>
              <span style={{ fontFamily: "var(--font-mono)" }} className="text-[var(--color-accent)]">
                Verified Stack
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
