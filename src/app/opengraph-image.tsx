import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Web World Studio — Software House, Shopify & Performance Media Agency";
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
          backgroundColor: "#F8F9FA",
          color: "#202124",
          padding: "64px",
          border: "2px solid #DADCE0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "16px",
                height: "16px",
                backgroundColor: "#1A73E8",
                borderRadius: "4px",
              }}
            />
            <div
              style={{
                display: "flex",
                gap: "8px",
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              <span>WEB WORLD</span>
              <span style={{ color: "#1A73E8" }}>STUDIO</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "18px",
              color: "#1A73E8",
              border: "1px solid #DADCE0",
              backgroundColor: "#FFFFFF",
              padding: "8px 18px",
              borderRadius: "999px",
            }}
          >
            Software House &amp; Paid Media Agency
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            <span>Media Buying, Full-Stack Coding</span>
            <div style={{ display: "flex", gap: "14px" }}>
              <span>&amp; Global Commerce—</span>
              <span style={{ color: "#1A73E8" }}>Engineered.</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#5F6368",
              lineHeight: 1.4,
            }}
          >
            Meta / Google / TikTok Ads • Next.js &amp; Shopify • SaaS &amp; AI • China Sourcing
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #DADCE0",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#3C4043",
          }}
        >
          <span>US • Canada • Malaysia • Japan • Pakistan • India</span>
          <span style={{ color: "#188038", fontWeight: 600 }}>
            25% Below Market • 12 Specialized Divisions
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
