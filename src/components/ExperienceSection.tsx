"use client";

import {
  certifications,
  educationItems,
  experiences,
  siteConfig,
} from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative section-space"
      style={{ background: "var(--color-bg-primary)" }}
    >
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="eyebrow block mb-3">— Professional Experience</span>
            <h2 className="section-title text-white max-w-2xl">
              Career Timeline &amp;{" "}
              <span className="gradient-gold">Verified Responsibilities.</span>
            </h2>
          </div>
          <a
            href={siteConfig.resumePdfHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost !py-2.5 !px-5 !text-xs shrink-0 self-start md:self-auto"
          >
            Download Resume (PDF) ↗
          </a>
        </div>

        <div className="flex flex-wrap gap-3 mb-10">
          <span className="px-3.5 py-2 rounded-xl bg-[rgba(232,201,154,0.08)] border border-[rgba(232,201,154,0.28)] text-xs text-white">
            <strong className="text-[var(--color-accent)]">4+ Years Combined Experience</strong>{" "}
            (Freelance, Operations &amp; Training since 2022)
          </span>
          <span className="px-3.5 py-2 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] text-xs text-white">
            <strong className="text-[var(--color-accent)]">2+ Years Dedicated In-house</strong>{" "}
            Digital Marketing Experience
          </span>
        </div>

        {/* Interactive Career Timeline */}
        <div className="relative pl-6 sm:pl-9 space-y-6 mb-14">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[1px] bg-gradient-to-b from-[var(--color-accent)] via-[rgba(255,255,255,0.14)] to-transparent"
          />

          {experiences.map((exp) => (
            <article key={exp.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[21px] sm:-left-[29px] top-6 w-3 h-3 rounded-full border-2 border-[var(--color-bg-primary)] ${
                  exp.isEditableStatus
                    ? "bg-[var(--color-accent)]"
                    : "bg-white/35"
                }`}
              />

              <div className="surface-card p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1">
                      <h3
                        className="text-lg sm:text-xl font-bold text-white"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {exp.role}
                      </h3>
                      {exp.statusBadge && (
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                            exp.isEditableStatus
                              ? "bg-[rgba(232,201,154,0.12)] text-[var(--color-accent)] border-[rgba(232,201,154,0.35)]"
                              : "bg-[rgba(52,211,153,0.12)] text-[var(--color-emerald)] border-[rgba(52,211,153,0.28)]"
                          }`}
                        >
                          {exp.statusBadge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-[var(--color-accent)]">
                      {exp.company}{" "}
                      <span className="text-[var(--color-text-secondary)] font-normal">
                        · {exp.location}
                      </span>
                    </p>
                  </div>

                  <span
                    className="text-xs text-[var(--color-text-secondary)] shrink-0"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3">
                  {exp.summary}
                </p>

                <ul className="space-y-1.5 mb-4">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="text-xs sm:text-sm text-[var(--color-text-secondary)] flex items-start gap-2"
                    >
                      <span className="text-[var(--color-accent)] mt-0.5" aria-hidden="true">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] border border-[rgba(255,255,255,0.1)] bg-[rgba(20,22,26,0.9)] text-[var(--color-text-secondary)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Education, Certifications & Languages */}
        <div id="education" className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 surface-card p-6 sm:p-7">
            <span className="eyebrow block mb-4">— Education &amp; Languages</span>
            <div className="space-y-3.5 mb-6">
              {educationItems.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-4 rounded-xl bg-[rgba(8,9,11,0.55)] border border-[rgba(255,255,255,0.08)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-bold text-white">{edu.degree}</h3>
                    <span
                      className="text-[11px] text-[var(--color-accent)] shrink-0"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[rgba(255,255,255,0.08)]">
              <div
                className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-accent)] mb-2.5"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Languages
              </div>
              <div className="flex flex-wrap gap-2">
                {siteConfig.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 rounded-full text-xs bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.1)] text-white"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 surface-card p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <span className="eyebrow block mb-4">— Verified Certifications &amp; Training</span>
              <div className="space-y-3.5">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-4 rounded-xl bg-[rgba(8,9,11,0.55)] border border-[rgba(255,255,255,0.08)]"
                  >
                    <span
                      className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-accent)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {cert.issuer}
                    </span>
                    <h3
                      className="text-base font-bold text-white mt-1 mb-1"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {cert.title}
                    </h3>
                    <p className="text-xs text-[var(--color-text-secondary)]">{cert.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 p-4 rounded-xl bg-[rgba(232,201,154,0.06)] border border-[rgba(232,201,154,0.18)] text-xs text-[var(--color-text-secondary)]">
              <strong className="text-white">Naan Mudhalvan Trainer Highlight:</strong> Trained
              2,000+ students across SEO, Google Ads, Meta Ads, and Social Media Marketing.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
