import { ImageResponse } from "next/og";

export const alt = "Web World Studio — Digital Engineering & Performance Media";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0A0908",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          border: "1px solid rgba(234,232,228,0.16)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "#EAE8E4",
            }}
          >
            WWS / WEB WORLD STUDIO
          </div>
          <div
            style={{
              fontSize: 16,
              color: "#9E988F",
              letterSpacing: "0.16em",
            }}
          >
            WWW.WEBWORLDSTUDIO.COM
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 0.96,
              letterSpacing: "-0.035em",
              color: "#FFFFFF",
            }}
          >
            Transforming brands for the digital economy.
          </div>
          <div
            style={{
              fontSize: 25,
              color: "#EAE8E4",
              maxWidth: 920,
              lineHeight: 1.35,
              opacity: 0.85,
            }}
          >
            Web Engineering • Shopify &amp; E-Commerce • Performance Media
            Buying • Brand &amp; Operations
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(234,232,228,0.18)",
            paddingTop: 28,
            fontSize: 18,
            color: "#9E988F",
          }}
        >
          <div>Wah Cantt, Pakistan • Middle East • UK • USA • Global</div>
          <div>wws.webworldstudio@gmail.com</div>
        </div>
      </div>
    ),
    size
  );
}
