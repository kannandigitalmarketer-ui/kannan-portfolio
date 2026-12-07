"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { processSteps, services } from "@/data/portfolio";
import { useInView } from "@/hooks/useAnimations";

export function ServicesSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section
      id="services"
      className="relative section-space"
      style={{ background: "var(--color-bg-primary)" }}
    >
      <div ref={ref} className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow block mb-3">— Focused Capabilities</span>
            <h2 className="section-title text-white max-w-2xl">
              Four Growth Pillars.{" "}
              <span className="gradient-gold">Zero Overlapping Fluff.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-md">
            Instead of fragmented services, every engagement connects paid acquisition, search
            visibility, and creative execution into one accountable system.
          </p>
        </div>

        {/* 4 Clean Service Pillar Cards */}
        <div className="grid md:grid-cols-2 gap-5 mb-14">
          {services.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="surface-card p-6 sm:p-8 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <span
                      className="px-2.5 py-1 rounded-lg bg-[rgba(212,175,122,0.12)] border border-[rgba(212,175,122,0.28)] text-[var(--color-accent-light)] text-xs font-semibold"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {service.num}
                    </span>
                    <span
                      className="text-xs uppercase tracking-[0.12em] text-[var(--color-text-muted)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {service.shortTitle}
                    </span>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    aria-label={`Explore ${service.title}`}
                    className="w-9 h-9 rounded-full border border-[rgba(255,255,255,0.12)] flex items-center justify-center text-[var(--color-text-secondary)] group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)] transition-colors"
                  >
                    ↗
                  </Link>
                </div>

                <h3
                  className="text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-[var(--color-accent-light)] transition-colors"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {service.title}
                </h3>

                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5">
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {service.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                    >
                      <span className="text-[var(--color-emerald)] mt-0.5 shrink-0" aria-hidden="true">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[rgba(255,255,255,0.07)] flex items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {service.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="text-[11px] px-2.5 py-1 rounded-md bg-[rgba(255,255,255,0.03)] text-[var(--color-text-muted)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-xs font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-light)] shrink-0 inline-flex items-center gap-1"
                >
                  Explore service <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compact 5-Step Operating Process */}
        <div className="surface-card p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <span className="eyebrow">— How Every Campaign Runs</span>
            <span className="text-xs text-[var(--color-text-muted)]">
              Transparent weekly loop from audit to scale
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {processSteps.map((item) => (
              <div
                key={item.num}
                className="p-4 rounded-xl bg-[rgba(255,255,255,0.025)] border border-[rgba(255,255,255,0.06)]"
              >
                <span
                  className="text-xs text-[var(--color-accent)] block mb-2"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {item.num}
                </span>
                <h4
                  className="text-sm font-bold text-white mb-1.5"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.title}
                </h4>
                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
