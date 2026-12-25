import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Web Word Studio — Engineering Digital Success.";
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
          backgroundColor: "#0A0D14",
          color: "#FFFFFF",
          padding: "64px",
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
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                backgroundColor: "#1E3A8A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              WWS
            </div>
            <span style={{ fontSize: "26px", fontWeight: 700 }}>
              Web Word Studio
            </span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "18px",
              color: "#CBD5E1",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: "999px",
              padding: "8px 20px",
            }}
          >
            UK &amp; UAE Digital Agency
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
            }}
          >
            Engineering Digital Success.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "25px",
              color: "#9CA3AF",
              lineHeight: 1.4,
            }}
          >
            Design • Custom Coding • Paid Ads • Media Buying • Global Payments
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#CBD5E1",
          }}
        >
          <span>webwordstudio.com</span>
          <span style={{ color: "#F97316", fontWeight: 600 }}>
            7 Specialized Services • $90–$1.2K Scopes
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
