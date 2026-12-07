import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, siteConfig } from "@/data/portfolio";
import { ServiceIcon } from "@/components/ServiceIcon";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};

  return {
    title: `${service.title} — Bangalore`,
    description: service.tagline,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((item) => item.slug !== service.slug);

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
          <Link href="/#services" className="hover:text-white transition-colors">
            Services
          </Link>
          <span>/</span>
          <span className="text-[var(--color-accent)]">{service.shortTitle}</span>
        </nav>

        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-xl bg-[rgba(232,201,154,0.12)] border border-[rgba(232,201,154,0.3)] text-[var(--color-accent)] flex items-center justify-center">
              <ServiceIcon iconKey={service.iconKey} />
            </span>
            <span className="eyebrow">
              Service {service.num} · {service.shortTitle}
            </span>
          </div>

          <h1 className="display-title text-white mb-5">{service.title}</h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-7">
            {service.tagline}
          </p>

          <div className="flex flex-wrap gap-3">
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

        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-7 surface-card p-6 sm:p-8">
            <h2
              className="text-xl font-bold text-white mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              What&apos;s Included
            </h2>
            <ul className="space-y-3.5">
              {service.whatsIncluded.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-[var(--color-text-secondary)]"
                >
                  <span className="text-[var(--color-emerald)] mt-0.5 shrink-0" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 surface-card p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2
                className="text-xl font-bold text-white mb-5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Ideal Fit For
              </h2>
              <ul className="space-y-3 mb-7">
                {service.goodFitFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                  >
                    <span className="text-[var(--color-accent)] mt-0.5" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[rgba(255,255,255,0.08)]">
              <div
                className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-accent)] mb-2.5"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Platforms &amp; Tools
              </div>
              <div className="flex flex-wrap gap-2">
                {service.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-md text-xs bg-white/[0.04] border border-white/10 text-white"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="surface-card p-6 sm:p-8 mb-12">
          <span className="eyebrow block mb-2">— Execution Process</span>
          <h2
            className="text-2xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            How I Deliver {service.shortTitle}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.process.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl bg-[#08090B] border border-[rgba(255,255,255,0.08)]"
              >
                <span
                  className="text-xs text-[var(--color-accent)] block mb-1.5"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
                <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[rgba(255,255,255,0.08)]">
          <span
            className="text-xs uppercase tracking-[0.14em] text-[var(--color-text-secondary)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Explore Other Services
          </span>
          <div className="flex flex-wrap gap-2.5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="px-4 py-2 rounded-full text-xs border border-[rgba(255,255,255,0.12)] text-[var(--color-text-secondary)] hover:text-white hover:border-[var(--color-accent)] transition-colors"
              >
                {other.shortTitle} ↗
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
