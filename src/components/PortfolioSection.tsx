"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { caseStudies, CaseStudyItem } from "@/data/portfolio";

const categories = [
  "All",
  "Paid Acquisition",
  "Brand & Reach",
  "SEO & Local",
  "Creative & Social",
] as const;

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [lightboxProject, setLightboxProject] = useState<CaseStudyItem | null>(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const filtered =
    activeCategory === "All"
      ? caseStudies
      : caseStudies.filter((item) => item.category === activeCategory);

  const openLightbox = (project: CaseStudyItem) => {
    setActiveGalleryIdx(0);
    setLightboxProject(project);
  };

  return (
    <section
      id="portfolio"
      className="relative section-space"
      style={{ background: "var(--color-bg-primary)" }}
    >
      <div className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="eyebrow block mb-3">— Portfolio &amp; Verified Projects</span>
            <h2 className="section-title text-white max-w-2xl">
              Selected Campaigns &amp;{" "}
              <span className="gradient-gold">Real Brand Execution.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--color-accent)] text-[#08090B] font-bold"
                      : "bg-[rgba(20,22,26,0.9)] text-[var(--color-text-secondary)] border border-[rgba(255,255,255,0.1)] hover:border-[var(--color-accent)] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="surface-card p-5 flex flex-col justify-between group"
            >
              <div>
                {/* Project Visual Thumbnail Stage — Original Client Logos / Gallery Slot */}
                <button
                  type="button"
                  onClick={() => openLightbox(project)}
                  aria-label={`Open preview gallery for ${project.title}`}
                  className="w-full text-left h-44 rounded-2xl bg-[var(--color-bg-secondary)] border border-[rgba(255,255,255,0.08)] p-4 mb-4 flex flex-col justify-between overflow-hidden hover:border-[var(--color-accent)] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {project.num} · {project.category}
                    </span>
                    <span className="text-[11px] text-[var(--color-text-secondary)]">
                      Inspect ↗
                    </span>
                  </div>

                  {project.galleryImages.length > 0 ? (
                    <div className="relative w-full h-24 rounded-xl overflow-hidden bg-[#08090B]">
                      <Image
                        src={project.galleryImages[0].src}
                        alt={project.galleryImages[0].alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 360px"
                        className="object-cover"
                      />
                    </div>
                  ) : project.clientLogos.length > 0 ? (
                    <div className="flex items-center justify-center gap-3 py-2">
                      {project.clientLogos.map((logo) => (
                        <div
                          key={logo.src}
                          className="h-16 flex-1 max-w-[160px] rounded-xl bg-white px-3 py-2 flex items-center justify-center"
                        >
                          <Image
                            src={logo.src}
                            alt={logo.alt}
                            width={140}
                            height={52}
                            className="max-h-12 w-auto object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-[rgba(232,201,154,0.28)] bg-[rgba(8,9,11,0.5)] px-4 py-4 text-center">
                      <div
                        className="text-xs font-semibold text-white"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {project.client}
                      </div>
                      <div className="text-[11px] text-[var(--color-text-secondary)] mt-1">
                        {project.platforms.slice(0, 3).join(" · ")}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-[var(--color-text-secondary)] w-full pt-1 border-t border-white/5">
                    <span>{project.industry}</span>
                    <span className="text-[var(--color-accent)]">
                      {project.galleryImages.length > 0
                        ? `${project.galleryImages.length} Visual Assets`
                        : "Gallery Ready for Upload"}
                    </span>
                  </div>
                </button>

                {/* Project Metadata & Copy */}
                <h3
                  className="text-lg font-bold text-white mb-1 group-hover:text-[var(--color-accent)] transition-colors"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {project.title}
                </h3>

                <p className="text-xs font-medium text-[var(--color-accent)] mb-2.5">
                  {project.client} · {project.industry}
                </p>

                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
                  {project.summary}
                </p>

                <div className="space-y-2 text-xs text-[var(--color-text-secondary)] mb-4 border-t border-[rgba(255,255,255,0.08)] pt-3">
                  <div>
                    <strong className="text-white">Objective:</strong> {project.objective}
                  </div>
                  <div>
                    <strong className="text-white">Execution:</strong> {project.execution[0]}
                  </div>
                  <div>
                    <strong className="text-[var(--color-emerald)]">Verified Outcome:</strong>{" "}
                    {project.resultNote}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => openLightbox(project)}
                  className="text-xs font-medium text-[var(--color-text-secondary)] hover:text-white cursor-pointer"
                >
                  Open Lightbox
                </button>
                <Link
                  href={`/work/${project.slug}`}
                  className="text-xs font-semibold text-[var(--color-accent)] hover:underline inline-flex items-center gap-1"
                >
                  View Case Study <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card bg-[#14161A] max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span
                    className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {lightboxProject.num} · {lightboxProject.client} · {lightboxProject.industry}
                  </span>
                  <h3
                    className="text-xl sm:text-2xl font-bold text-white mt-1"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {lightboxProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxProject(null)}
                  aria-label="Close lightbox"
                  className="w-9 h-9 rounded-full border border-white/15 text-white hover:border-[var(--color-accent)] flex items-center justify-center cursor-pointer shrink-0"
                >
                  ✕
                </button>
              </div>

              {/* Gallery / Original Brand Display */}
              <div className="rounded-2xl bg-[#08090B] border border-white/10 p-5 mb-5">
                {lightboxProject.galleryImages.length > 0 ? (
                  <div>
                    <div className="relative h-64 rounded-xl overflow-hidden mb-3">
                      <Image
                        src={lightboxProject.galleryImages[activeGalleryIdx].src}
                        alt={lightboxProject.galleryImages[activeGalleryIdx].alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 600px"
                        className="object-contain"
                      />
                    </div>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      {lightboxProject.galleryImages[activeGalleryIdx].caption}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {lightboxProject.clientLogos.length > 0 && (
                      <div className="flex flex-wrap items-center gap-3">
                        {lightboxProject.clientLogos.map((logo) => (
                          <div
                            key={logo.src}
                            className="h-14 rounded-xl bg-white px-4 py-2 flex items-center justify-center"
                          >
                            <Image
                              src={logo.src}
                              alt={logo.alt}
                              width={140}
                              height={44}
                              className="max-h-10 w-auto object-contain"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="rounded-xl border border-dashed border-[rgba(232,201,154,0.28)] p-4 text-xs text-[var(--color-text-secondary)]">
                      Creative gallery slot is ready for original campaign posters, Reels
                      thumbnails, and verified ad screenshots (no stock or fabricated graphics used).
                    </div>
                  </div>
                )}
              </div>

              {/* Verified Metrics Row */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {lightboxProject.verifiedMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-white/10"
                  >
                    <div
                      className="text-sm sm:text-base font-bold text-white"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {m.value}
                    </div>
                    <div className="text-[11px] text-[var(--color-text-secondary)]">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm text-[var(--color-text-secondary)] mb-6">
                <p>
                  <strong className="text-white">Objective:</strong> {lightboxProject.objective}
                </p>
                <p>
                  <strong className="text-white">Verified Outcome:</strong>{" "}
                  {lightboxProject.resultNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setLightboxProject(null)}
                  className="btn-ghost !py-2.5 !px-5 !text-xs"
                >
                  Close
                </button>
                <Link
                  href={`/work/${lightboxProject.slug}`}
                  className="btn-gold !py-2.5 !px-5 !text-xs"
                >
                  View Full Case Study ↗
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
