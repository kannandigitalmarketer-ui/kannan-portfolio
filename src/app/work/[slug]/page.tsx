import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, siteConfig } from "@/data/portfolio";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};

  return {
    title: `${study.title} — Case Study`,
    description: study.summary,
    alternates: {
      canonical: `/work/${study.slug}`,
    },
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  const relatedStudies = caseStudies.filter((item) => item.slug !== study.slug).slice(0, 3);

  return (
    <main className="pt-28 sm:pt-32 pb-20">
      <div className="container-shell">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] mb-8"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/#case-studies" className="hover:text-white transition-colors">
            Case Studies
          </Link>
          <span>/</span>
          <span className="text-[var(--color-accent)]">{study.num}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-7">
            <span className="eyebrow block mb-3">
              Case Study {study.num} · {study.industry}
            </span>
            <h1 className="section-title text-white mb-3">{study.title}</h1>
            <p className="text-sm font-semibold text-[var(--color-accent)] mb-4">
              {study.client}
            </p>
            <p className="text-base text-[var(--color-text-secondary)] leading-relaxed mb-6">
              {study.summary}
            </p>

            <div className="grid grid-cols-3 gap-3">
              {study.verifiedMetrics.map((metric) => (
                <div key={metric.label} className="surface-card p-4">
                  <div
                    className="text-lg sm:text-xl font-bold text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {metric.value}
                  </div>
                  <div className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 surface-card p-6 space-y-4">
            <div
              className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Client Identity &amp; Creative Assets
            </div>

            {study.clientLogos.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {study.clientLogos.map((logo) => (
                  <div
                    key={logo.src}
                    className="h-16 rounded-xl bg-white px-4 py-2 flex items-center justify-center"
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={150}
                      height={52}
                      className="max-h-12 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            )}

            {study.galleryImages.length > 0 ? (
              <div className="grid gap-3">
                {study.galleryImages.map((img) => (
                  <div key={img.src} className="relative h-48 rounded-xl overflow-hidden bg-[#08090B]">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[rgba(232,201,154,0.28)] bg-[#08090B] p-4 text-xs text-[var(--color-text-secondary)]">
                Creative examples slot ready for original campaign posters, Reels thumbnails, and
                verified dashboard screenshots.
              </div>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-5 surface-card p-6 sm:p-7 space-y-6">
            <div>
              <h2
                className="text-lg font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Client Background &amp; Objective
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-2">
                {study.clientBackground}
              </p>
              <p className="text-sm text-white/90 leading-relaxed">{study.objective}</p>
            </div>

            <div className="pt-5 border-t border-[rgba(255,255,255,0.08)]">
              <h2
                className="text-lg font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Challenges
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {study.challenges}
              </p>
            </div>

            <div className="pt-5 border-t border-[rgba(255,255,255,0.08)]">
              <h3 className="text-sm font-bold text-white mb-2.5">Platforms Used</h3>
              <div className="flex flex-wrap gap-2">
                {study.platforms.map((ch) => (
                  <span
                    key={ch}
                    className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-white"
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 surface-card p-6 sm:p-7 space-y-6">
            <div>
              <h2
                className="text-lg font-bold text-white mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Campaign Strategy
              </h2>
              <ul className="space-y-2.5">
                {study.strategy.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)]"
                  >
                    <span
                      className="text-xs text-[var(--color-accent)] mt-0.5 shrink-0"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[rgba(255,255,255,0.08)]">
              <h2
                className="text-lg font-bold text-white mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Execution &amp; Deliverables
              </h2>
              <ul className="space-y-2 mb-4">
                {study.execution.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                  >
                    <span className="text-[var(--color-accent)]">•</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {study.deliverables.map((del) => (
                  <span
                    key={del}
                    className="px-3 py-1 rounded-full text-xs bg-[rgba(232,201,154,0.08)] border border-[rgba(232,201,154,0.22)] text-[var(--color-accent)]"
                  >
                    ✓ {del}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.22)]">
              <div
                className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-emerald)] mb-1"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Verified Results
              </div>
              <p className="text-sm text-white">{study.resultNote}</p>
            </div>
          </div>
        </div>

        <div className="surface-card p-6 sm:p-8 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2
              className="text-xl font-bold text-white mb-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Looking for structured performance execution?
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Book a growth audit or message directly on WhatsApp to discuss your campaign goals.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/#contact" className="btn-gold">
              Book a Growth Audit ↗
            </Link>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              Connect on WhatsApp ↗
            </a>
          </div>
        </div>

        <div>
          <span className="eyebrow block mb-4">— More Case Studies</span>
          <div className="grid md:grid-cols-3 gap-4">
            {relatedStudies.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="surface-card p-5 block group"
              >
                <span
                  className="text-[11px] text-[var(--color-accent)] block mb-1"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {item.num} · {item.category}
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-[var(--color-accent)] transition-colors mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[var(--color-text-secondary)]">{item.client}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
