"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/portfolio";

const navLinks = [
  { num: "01", label: "About", href: "/#about" },
  { num: "02", label: "Services", href: "/#services" },
  { num: "03", label: "Work & Results", href: "/#work" },
  { num: "04", label: "Experience", href: "/#experience" },
  { num: "05", label: "Toolkit", href: "/#toolkit" },
  { num: "06", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isWorkRoute = pathname.startsWith("/work");
  const isServiceRoute = pathname.startsWith("/services");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[rgba(7,8,12,0.88)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.08)] py-3"
            : "bg-[rgba(7,8,12,0.55)] backdrop-blur-md border-b border-transparent py-4"
        }`}
      >
        <div className="container-shell flex items-center justify-between gap-6">
          {/* Brand Lockup */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            aria-label="Kannan Digital Home"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ecd1a8] to-[#a68250] text-[#07080c] font-display font-extrabold text-sm flex items-center justify-center tracking-tight shadow-sm group-hover:scale-105 transition-transform">
              KD
            </span>
            <span className="flex flex-col leading-tight">
              <span
                className="text-white font-bold text-base tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Kannan Digital<span className="text-[var(--color-accent)]">.</span>
              </span>
              <span
                className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-muted)] hidden sm:block"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Performance &amp; Growth
              </span>
            </span>
          </Link>

          {/* Desktop Navigation — consistent across all routes */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const active =
                (link.label === "Services" && isServiceRoute) ||
                (link.label === "Work & Results" && isWorkRoute);

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-text-secondary)] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium px-4 py-2.5 rounded-full border border-[rgba(255,255,255,0.12)] text-[var(--color-text-secondary)] hover:text-white hover:border-[var(--color-emerald)] transition-colors"
            >
              WhatsApp
            </a>
            <Link href="/#contact" className="btn-gold !py-2.5 !px-5 !text-xs">
              Book Growth Audit
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] text-white"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 lg:hidden bg-[rgba(7,8,12,0.97)] backdrop-blur-2xl pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-4 border-b border-[rgba(255,255,255,0.08)] text-white hover:text-[var(--color-accent)] transition-colors"
                >
                  <span className="flex items-center gap-4">
                    <span
                      className="text-xs text-[var(--color-accent)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {link.num}
                    </span>
                    <span
                      className="text-xl font-semibold"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {link.label}
                    </span>
                  </span>
                  <span className="text-[var(--color-text-muted)]" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </nav>

            <div className="space-y-3 pt-6">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-gold w-full"
              >
                Book a Growth Audit
              </Link>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full"
              >
                Chat on WhatsApp ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
