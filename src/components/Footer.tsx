"use client";

import Link from "next/link";
import { services, siteConfig } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="border-t border-[rgba(255,255,255,0.09)] py-12 sm:py-14"
      style={{ background: "var(--color-bg-secondary)" }}
    >
      <div className="container-shell">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-[rgba(255,255,255,0.08)]">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <span
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E8C99A] to-[#C9A46B] text-[#08090B] font-extrabold text-sm flex items-center justify-center"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {siteConfig.brandMark}
              </span>
              <span className="flex flex-col leading-tight">
                <span
                  className="text-lg font-bold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {siteConfig.brandName}
                  <span className="text-[var(--color-accent)]">.</span>
                </span>
                <span
                  className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {siteConfig.brandDescriptor}
                </span>
              </span>
            </Link>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-sm leading-relaxed mb-4">
              {siteConfig.positioning}. Helping brands grow through paid advertising, SEO,
              creative strategy, and lead generation.
            </p>
            <div className="text-xs text-[var(--color-text-secondary)] space-y-1">
              <p>{siteConfig.email}</p>
              <p>
                {siteConfig.phone} · {siteConfig.location}
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4
              className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent)] mb-3.5"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <li><Link href="/#about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/#brands" className="hover:text-white transition-colors">Brands &amp; Clients</Link></li>
              <li><Link href="/#portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link href="/#case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link href="/#experience" className="hover:text-white transition-colors">Experience</Link></li>
              <li><Link href="/#skills" className="hover:text-white transition-colors">Skills &amp; Tools</Link></li>
              <li><Link href="/#contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h4
              className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent)] mb-3.5"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Services
            </h4>
            <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-[var(--color-text-secondary)]">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-text-secondary)]">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName} · {siteConfig.personName}. All
            rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
