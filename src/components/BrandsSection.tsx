"use client";

import Image from "next/image";
import { pendingLogoClients, verifiedLogoClients } from "@/data/portfolio";

export function BrandsSection() {
  return (
    <section
      id="brands"
      className="relative section-space"
      style={{ background: "var(--color-bg-primary)" }}
    >
      <div className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <span className="eyebrow block mb-3">— Brands &amp; Clients</span>
            <h2 className="section-title text-white max-w-2xl">
              Organizations &amp; Brands{" "}
              <span className="gradient-gold">I&apos;ve Supported.</span>
            </h2>
          </div>
          <p className="text-sm text-[var(--color-text-secondary)] max-w-md">
            Original logos from past and ongoing freelance, institutional, and in-house marketing
            engagements across education, retail, tech, and commerce.
          </p>
        </div>

        {/* 8 Original Client Logos Grid — High-Contrast White Logo Surface Preserving Aspect Ratios */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 mb-10">
          {verifiedLogoClients.map((client) => (
            <div
              key={client.name}
              className="surface-card p-4 sm:p-5 flex flex-col justify-between group"
            >
              <div className="h-24 rounded-xl bg-white px-4 py-3 flex items-center justify-center mb-4 overflow-hidden border border-white/10">
                <Image
                  src={client.logoPath}
                  alt={client.alt}
                  width={180}
                  height={72}
                  className="max-h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div>
                <h3
                  className="text-sm font-bold text-white leading-snug"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {client.name}
                </h3>
                <p className="text-[11px] text-[var(--color-accent)] mt-0.5">
                  {client.sector}
                </p>
                <p className="text-[11px] text-[var(--color-text-secondary)] mt-1">
                  {client.engagementNote}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Verified Clients — Flexible Slots Awaiting Original Logo Files (No Fake Logos) */}
        <div className="surface-card p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <span
              className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Additional Verified Client Engagements
            </span>
            <span className="text-xs text-[var(--color-text-secondary)]">
              Logo gallery slots ready for original logo uploads
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {pendingLogoClients.map((client) => (
              <div
                key={client.name}
                className="p-3.5 rounded-xl bg-[rgba(8,9,11,0.55)] border border-[rgba(255,255,255,0.08)]"
              >
                <div className="text-sm font-semibold text-white">{client.name}</div>
                <div className="text-[11px] text-[var(--color-text-secondary)] mt-0.5">
                  {client.sector}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
