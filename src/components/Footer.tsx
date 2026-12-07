"use client";

import Link from "next/link";
import { services, siteConfig } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="border-t border-[rgba(255,255,255,0.08)] py-12 sm:py-14"
      style={{ background: "var(--color-bg-secondary)" }}
    >
      <div className="container-shell">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-[rgba(255,255,255,0.07)]">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ecd1a8] to-[#a68250] text-[#07080c] font-display font-extrabold text-sm flex items-center justify-center">
                KD
              </span>
              <span
                className="text-lg font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Kannan Digital<span className="text-[var(--color-accent)]">.</span>
              </span>
            </Link>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-sm leading-relaxed mb-4">
              {siteConfig.tagline} Performance marketing, SEO, and creative growth systems led
              by {siteConfig.personName} in Bangalore.
            </p>
            <div className="text-xs text-[var(--color-text-muted)] space-y-1">
              <p>{siteConfig.email}</p>
              <p>{siteConfig.phone} · {siteConfig.location}</p>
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
              <li><Link href="/#services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/#work" className="hover:text-white transition-colors">Work &amp; Results</Link></li>
              <li><Link href="/#experience" className="hover:text-white transition-colors">Experience</Link></li>
              <li><Link href="/#contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4
              className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent)] mb-3.5"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Service Pages
            </h4>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-text-muted)]">
          <p>© {new Date().getFullYear()} Kannan Digital · {siteConfig.personName}. All rights reserved.</p>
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
