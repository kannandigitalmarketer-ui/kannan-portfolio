"use client";

import { motion } from "framer-motion";
import { certifications, education, experiences, siteConfig } from "@/data/portfolio";
import { useInView } from "@/hooks/useAnimations";

export function ExperienceSection() {
  const { ref, isInView } = useInView(0.08);

  return (
    <section
      id="experience"
      className="relative section-space"
      style={{ background: "var(--color-bg-primary)" }}
    >
      <div ref={ref} className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow block mb-3">— Experience &amp; Credentials</span>
            <h2 className="section-title text-white max-w-2xl">
              Hands-On Leadership.{" "}
              <span className="gradient-gold">Across Every Chapter.</span>
            </h2>
          </div>
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost !py-2.5 !px-5 !text-xs shrink-0 self-start md:self-auto"
          >
            Request Latest CV / Resume ↗
          </a>
        </div>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-9 space-y-6 mb-14">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[1px] bg-gradient-to-b from-[var(--color-accent)] via-[rgba(255,255,255,0.12)] to-transparent"
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={`${exp.role}-${exp.company}`}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="relative"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[21px] sm:-left-[29px] top-6 w-3 h-3 rounded-full border-2 border-[var(--color-bg-primary)] ${
                  exp.isCurrent
                    ? "bg-[var(--color-accent)] shadow-[0_0_14px_rgba(212,175,122,0.7)]"
                    : "bg-white/30"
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
                      {exp.isCurrent && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[rgba(52,211,153,0.14)] text-[var(--color-emerald)] border border-[rgba(52,211,153,0.28)]">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-[var(--color-accent-light)]">
                      {exp.company}{" "}
                      <span className="text-[var(--color-text-muted)] font-normal">
                        · {exp.location}
                      </span>
                    </p>
                  </div>

                  <span
                    className="text-xs text-[var(--color-text-muted)] shrink-0"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3">
                  {exp.summary}
                </p>

                <ul className="space-y-1.5 mb-4">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-xs sm:text-sm text-[var(--color-text-muted)] flex items-start gap-2"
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
                      className="px-2.5 py-1 rounded-full text-[11px] border border-[rgba(255,255,255,0.09)] bg-[rgba(255,255,255,0.025)] text-[var(--color-text-secondary)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education, Certifications & Languages */}
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 surface-card p-6 sm:p-7">
            <span className="eyebrow block mb-4">— Education &amp; Languages</span>
            <div className="space-y-4 mb-6">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-4 rounded-xl bg-[rgba(255,255,255,0.025)] border border-[rgba(255,255,255,0.06)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-sm font-bold text-white">{edu.degree}</h4>
                    <span
                      className="text-[11px] text-[var(--color-accent)] shrink-0"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[rgba(255,255,255,0.08)]">
              <div
                className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-muted)] mb-2.5"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Languages
              </div>
              <div className="flex flex-wrap gap-2">
                {siteConfig.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 rounded-full text-xs bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] text-[var(--color-text-secondary)]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 surface-card p-6 sm:p-7">
            <span className="eyebrow block mb-4">— Certifications &amp; Training</span>
            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="p-4 rounded-xl bg-[rgba(255,255,255,0.025)] border border-[rgba(255,255,255,0.06)] flex flex-col justify-between"
                >
                  <div>
                    <span
                      className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-accent)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {cert.issuer}
                    </span>
                    <h4
                      className="text-sm font-bold text-white mt-1 mb-1.5"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {cert.title}
                    </h4>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)]">{cert.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
