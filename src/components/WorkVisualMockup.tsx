import { CaseStudy } from "@/data/portfolio";

export function WorkVisualMockup({ study }: { study: CaseStudy }) {
  if (study.visualType === "admissions-funnel") {
    return (
      <div className="h-48 rounded-xl bg-[#0B0F17] border border-[rgba(255,255,255,0.08)] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]" style={{ fontFamily: "var(--font-mono)" }}>
          <span>Admissions Funnel · 4 Campuses</span>
          <span className="text-[var(--color-emerald)]">● Active</span>
        </div>
        <div className="space-y-2 my-2">
          {[
            { label: "Meta + Reels Discovery", width: "92%", tag: "Top Funnel" },
            { label: "Google Search High-Intent", width: "74%", tag: "Capture" },
            { label: "WhatsApp / Counseling CRM", width: "54%", tag: "Qualified" },
          ].map((bar) => (
            <div key={bar.label} className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-white/85">{bar.label}</span>
                <span className="text-[var(--color-accent)]" style={{ fontFamily: "var(--font-mono)" }}>
                  {bar.tag}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#d4af7a] to-[#34d399]"
                  style={{ width: bar.width }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[11px] text-[var(--color-text-muted)] pt-2 border-t border-white/5">
          <span>Ebenezer · YES · Nursing Institutes</span>
          <span className="text-white/80">Bangalore</span>
        </div>
      </div>
    );
  }

  if (study.visualType === "ads-dashboard") {
    return (
      <div className="h-48 rounded-xl bg-[#0B0F17] border border-[rgba(255,255,255,0.08)] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]" style={{ fontFamily: "var(--font-mono)" }}>
          <span>Meta Ads Manager · JMJ Jewellers</span>
          <span className="text-[#E5C185]">Creative A/B</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-2">
          <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
            <div className="text-base font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>3.3M+</div>
            <div className="text-[10px] text-[var(--color-text-muted)]">Reach</div>
          </div>
          <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
            <div className="text-base font-bold text-[#E5C185]" style={{ fontFamily: "var(--font-display)" }}>3.5M+</div>
            <div className="text-[10px] text-[var(--color-text-muted)]">Impressions</div>
          </div>
          <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
            <div className="text-base font-bold text-[var(--color-emerald)]" style={{ fontFamily: "var(--font-display)" }}>697+</div>
            <div className="text-[10px] text-[var(--color-text-muted)]">Link Clicks</div>
          </div>
        </div>
        {/* Clean SVG trend line */}
        <svg viewBox="0 0 280 42" className="w-full h-10" aria-hidden="true">
          <path
            d="M 4 36 C 48 34, 72 20, 112 24 C 152 28, 185 8, 224 12 C 248 14, 265 6, 276 4"
            fill="none"
            stroke="#E5C185"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 4 36 C 48 34, 72 20, 112 24 C 152 28, 185 8, 224 12 C 248 14, 265 6, 276 4 L 276 42 L 4 42 Z"
            fill="rgba(229,193,133,0.12)"
          />
        </svg>
      </div>
    );
  }

  if (study.visualType === "finance-metrics") {
    return (
      <div className="h-48 rounded-xl bg-[#0B0F17] border border-[rgba(255,255,255,0.08)] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]" style={{ fontFamily: "var(--font-mono)" }}>
          <span>Segmented Message Funnel</span>
          <span className="text-[var(--color-emerald)]">9.7M+ Imp.</span>
        </div>
        <div className="flex items-end gap-2 h-24 pt-3 px-1">
          {[32, 48, 44, 66, 78, 90, 96].map((pct, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-[rgba(52,211,153,0.25)] to-[#34d399]"
                style={{ height: `${pct}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between text-[11px] pt-2 border-t border-white/5">
          <span className="text-white/80 font-medium">5.1M+ Reach</span>
          <span className="text-[var(--color-emerald)] font-medium">Cold → Warm Messages</span>
        </div>
      </div>
    );
  }

  if (study.visualType === "textile-growth") {
    return (
      <div className="h-48 rounded-xl bg-[#0B0F17] border border-[rgba(255,255,255,0.08)] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]" style={{ fontFamily: "var(--font-mono)" }}>
          <span>Apparel Retargeting Loop</span>
          <span className="text-[#60A5FA]">Wearz · Textile</span>
        </div>
        <div className="grid grid-cols-2 gap-3 my-2">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <div className="text-[10px] text-[var(--color-text-muted)] uppercase mb-1">Prospecting</div>
            <div className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>105K+</div>
            <div className="text-[11px] text-[#60A5FA]">Unique Reach</div>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <div className="text-[10px] text-[var(--color-text-muted)] uppercase mb-1">Retargeting</div>
            <div className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>121K+</div>
            <div className="text-[11px] text-[var(--color-emerald)]">Impressions</div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[var(--color-text-muted)] pt-2 border-t border-white/5">
          <span>Feed + Stories Placements</span>
          <span className="text-white/80">Product Catalog</span>
        </div>
      </div>
    );
  }

  if (study.visualType === "seo-chart") {
    return (
      <div className="h-48 rounded-xl bg-[#0B0F17] border border-[rgba(255,255,255,0.08)] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]" style={{ fontFamily: "var(--font-mono)" }}>
          <span>Google Search &amp; Map Pack</span>
          <span className="text-[#A78BFA]">Organic + GBP</span>
        </div>
        <div className="space-y-2 my-1">
          {[
            { query: "Best nursing college in Bangalore", pos: "Local + Search" },
            { query: "Google Business Profile Optimization", pos: "Map Pack" },
            { query: "Service Intent Schema & Metadata", pos: "Indexed" },
          ].map((row) => (
            <div
              key={row.query}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/5 text-[11px]"
            >
              <span className="text-white/85 truncate">{row.query}</span>
              <span className="text-[#A78BFA] shrink-0" style={{ fontFamily: "var(--font-mono)" }}>
                {row.pos}
              </span>
            </div>
          ))}
        </div>
        <div className="text-[11px] text-[var(--color-text-muted)] pt-1 border-t border-white/5 flex justify-between">
          <span>Search Console + GBP</span>
          <span className="text-[var(--color-emerald)]">High-Intent Traffic</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-48 rounded-xl bg-[#0B0F17] border border-[rgba(255,255,255,0.08)] p-4 flex gap-3 overflow-hidden">
      {/* 9:16 Reel Preview Mockup */}
      <div className="w-24 shrink-0 rounded-lg bg-gradient-to-b from-[#23192d] via-[#131822] to-[#0b0f17] border border-white/10 p-2.5 flex flex-col justify-between">
        <span className="text-[9px] uppercase tracking-wider text-[#F472B6]" style={{ fontFamily: "var(--font-mono)" }}>
          9:16 Reel
        </span>
        <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto text-white text-xs">
          ▶
        </div>
        <div className="space-y-1">
          <div className="h-1 w-full rounded bg-white/20" />
          <div className="h-1 w-2/3 rounded bg-[#F472B6]" />
        </div>
      </div>

      {/* Poster & Calendar Stack */}
      <div className="flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]" style={{ fontFamily: "var(--font-mono)" }}>
          <span>Creative Studio</span>
          <span className="text-[#F472B6]">Posters + Reels</span>
        </div>
        <div className="space-y-1.5">
          <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 text-[11px] text-white/90">
            0–3s Visual Hook &amp; Kinetic Captions
          </div>
          <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 text-[11px] text-white/75">
            Zenvayal · AstroBlack · Ebenezer
          </div>
        </div>
        <div className="text-[11px] text-[var(--color-text-muted)] flex justify-between">
          <span>Static + Motion</span>
          <span className="text-white/80">Multi-Ratio Export</span>
        </div>
      </div>
    </div>
  );
}
