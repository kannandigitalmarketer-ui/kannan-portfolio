"use client";

import Link from "next/link";
import { services } from "@/data/portfolio";
import { ServiceIcon } from "@/components/ServiceIcon";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative section-space"
      style={{ background: "var(--color-bg-secondary)" }}
    >
      <div className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow block mb-3">— Services</span>
            <h2 className="section-title text-white max-w-2xl">
              Full-Funnel Capabilities Built for{" "}
              <span className="gradient-gold">Acquisition &amp; Brand Demand.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-md">
            Eight specialized execution pillars—from paid media and search visibility to ad
            creatives, Reels production, and conversion optimization.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <article
              key={service.slug}
              className="surface-card p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[rgba(232,201,154,0.12)] border border-[rgba(232,201,154,0.3)] text-[var(--color-accent)] flex items-center justify-center">
                    <ServiceIcon iconKey={service.iconKey} />
                  </div>
                  <span
                    className="text-xs text-[var(--color-text-secondary)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {service.num}
                  </span>
                </div>

                <h3
                  className="text-lg font-bold text-white mb-2.5 group-hover:text-[var(--color-accent)] transition-colors"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {service.title}
                </h3>

                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5">
                  {service.description}
                </p>

                <div className="border-t border-[rgba(255,255,255,0.08)] pt-4 mb-5">
                  <div
                    className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] mb-2.5"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Deliverables
                  </div>
                  <ul className="space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[var(--color-text-secondary)]"
                      >
                        <span className="text-[var(--color-emerald)] mt-0.5 shrink-0" aria-hidden="true">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.09)] text-xs font-semibold text-white group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)] transition-colors"
              >
                <span>Explore Service</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
