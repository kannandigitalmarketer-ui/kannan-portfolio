import { ImageResponse } from "next/og";

export const alt = "Kannan Digital — Performance Marketing & Growth by Kannan S";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #08090B 0%, #14161A 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand Lockup */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #E8C99A 0%, #C9A46B 100%)",
              color: "#08090B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            KD
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "28px", fontWeight: 700, color: "#FFFFFF" }}>
              Kannan Digital.
            </div>
            <div
              style={{
                fontSize: "15px",
                letterSpacing: "0.18em",
                color: "#E8C99A",
                textTransform: "uppercase",
              }}
            >
              Performance &amp; Growth · Bangalore, India
            </div>
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: "52px", fontWeight: 800, lineHeight: 1.12, color: "#FFFFFF" }}>
            <span>Performance Marketing That Turns</span>
            <span style={{ color: "#E8C99A" }}>Strategy Into Measurable Growth.</span>
          </div>
          <div style={{ fontSize: "24px", color: "#A5A5A5", lineHeight: 1.4 }}>
            Kannan S — Digital Marketing Manager | Meta Ads · Google Ads · SEO · Creative Strategy
          </div>
        </div>

        {/* Bottom Verified Strip */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#E8C99A",
          }}
        >
          <div>4+ Yrs Combined · 2+ Yrs Dedicated In-house</div>
          <div style={{ color: "#A5A5A5" }}>•</div>
          <div>60+ Campaigns</div>
          <div style={{ color: "#A5A5A5" }}>•</div>
          <div>13M+ Finance, JMJ &amp; Textile Imp.</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
