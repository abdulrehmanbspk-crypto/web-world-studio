import { ImageResponse } from "next/og";

export const alt = "Web World Studio — Engineering Digital Success";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(59,130,246,0.28), transparent 45%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.12)",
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
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "#FFFFFF",
            }}
          >
            WWS / WEB WORLD STUDIO
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#60A5FA",
              letterSpacing: "0.16em",
            }}
          >
            WWW.WEBWORLDSTUDIO.COM
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
            }}
          >
            ENGINEERING DIGITAL SUCCESS.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#D1D1D6",
              maxWidth: 920,
              lineHeight: 1.35,
            }}
          >
            Web Engineering • Shopify &amp; E-Commerce • Performance Media
            Buying • Brand &amp; AI Systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: 28,
            fontSize: 18,
            color: "#8E8E93",
          }}
        >
          <div>Pakistan • Middle East • UK • USA • Global</div>
          <div>wws.webworldstudio@gmail.com</div>
        </div>
      </div>
    ),
    size
  );
}

