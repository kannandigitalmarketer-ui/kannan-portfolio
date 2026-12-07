"use client";

import Image from "next/image";
import { educationItems, siteConfig } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative section-space"
      style={{ background: "var(--color-bg-secondary)" }}
    >
      <div className="container-shell">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Actual Portrait Photograph + Editorial Profile Snapshot */}
          <div className="lg:col-span-5">
            <div className="surface-card p-6 sm:p-7">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto mb-6 rounded-full overflow-hidden border-2 border-[rgba(232,201,154,0.45)] bg-white shadow-xl">
                <Image
                  src={siteConfig.portraitSrc}
                  alt="Kannan S, Digital Marketing Manager and Performance Marketing Specialist in Bangalore"
                  fill
                  sizes="(max-width: 640px) 224px, 256px"
                  className="object-cover"
                />
              </div>

              <div className="text-center mb-5">
                <h2
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {siteConfig.personName}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--color-accent)] mt-1">
                  {siteConfig.positioning}
                </p>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm border-t border-[rgba(255,255,255,0.08)] pt-4 mb-5">
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--color-text-secondary)]">Combined Experience</span>
                  <span className="text-white font-medium text-right">
                    4+ Years (2+ Yrs Dedicated In-House)
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--color-text-secondary)]">Education</span>
                  <span className="text-white font-medium text-right">
                    {educationItems[0].degree.split(" (")[0]} · B.Com
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--color-text-secondary)]">Languages</span>
                  <span className="text-white font-medium text-right">Tamil · English · Telugu</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--color-text-secondary)]">Base</span>
                  <span className="text-white font-medium text-right">{siteConfig.location}</span>
                </div>
              </div>

              <a
                href={siteConfig.resumePdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full !py-2.5 !text-xs"
              >
                Download Original Resume (PDF) ↗
              </a>
            </div>
          </div>

          {/* Right: Editorial Career Overview & Marketing Philosophy */}
          <div className="lg:col-span-7">
            <span className="eyebrow block mb-3">— About Me</span>
            <h2 className="section-title text-white mb-5">
              Strategy Is the Foundation.{" "}
              <span className="gradient-gold">Execution Is the Proof.</span>
            </h2>

            <p className="text-base text-[var(--color-text-secondary)] leading-relaxed mb-4">
              With <strong className="text-white font-semibold">4+ years of combined experience</strong>{" "}
              spanning freelance campaigns since 2022, client operations, Naan Mudhalvan training,
              and <strong className="text-white font-semibold">2+ years in dedicated in-house digital marketing roles</strong>,
              I bridge paid media precision with in-house creative execution across education,
              healthcare, jewellery, finance, textiles, real estate, and local services.
            </p>
            <p className="text-base text-[var(--color-text-secondary)] leading-relaxed mb-7">
              From directing multi-campus admissions funnels and scaling high-reach retail brand
              campaigns to training <strong className="text-white font-semibold">2,000+</strong>{" "}
              students under the Naan Mudhalvan Scheme, my focus stays simple: build systems that
              generate qualified inquiries and measurable visibility.
            </p>

            {/* Marketing Philosophy Pillars */}
            <div className="grid sm:grid-cols-3 gap-4 mb-7">
              {[
                {
                  num: "01",
                  title: "Business Outcomes First",
                  desc: "Campaigns are structured around qualified leads, admissions, and store/brand demand—not empty vanity reach.",
                },
                {
                  num: "02",
                  title: "Creative + Media Alignment",
                  desc: "Posters, Reels, copy, and targeting are built together so ad fatigue never stalls performance.",
                },
                {
                  num: "03",
                  title: "Verified Tracking",
                  desc: "Clean Meta Pixel, CAPI, GTM, and GA4 attribution gives stakeholders transparent clarity.",
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="p-4 rounded-2xl bg-[rgba(8,9,11,0.55)] border border-[rgba(255,255,255,0.08)]"
                >
                  <span
                    className="text-xs text-[var(--color-accent)] block mb-1.5"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {item.num}
                  </span>
                  <h3
                    className="text-sm font-bold text-white mb-1.5"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Achievements Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { val: "13M+", lbl: "Finance, JMJ & Textile Imp." },
                { val: "60+", lbl: "Campaigns Led" },
                { val: "2,000+", lbl: "Students Trained" },
                { val: "8+", lbl: "Industries Served" },
              ].map((ach) => (
                <div
                  key={ach.lbl}
                  className="p-3.5 rounded-xl bg-[rgba(232,201,154,0.06)] border border-[rgba(232,201,154,0.18)] text-center"
                >
                  <div
                    className="text-xl font-extrabold text-[var(--color-accent)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {ach.val}
                  </div>
                  <div className="text-[11px] text-[var(--color-text-secondary)] mt-0.5">
                    {ach.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
