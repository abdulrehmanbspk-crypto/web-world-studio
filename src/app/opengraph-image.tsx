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
          backgroundColor: "#0B0A09",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 80px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          border: "1px solid rgba(212,176,106,0.28)",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(212,176,106,0.14), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <svg width="54" height="54" viewBox="0 0 64 64" fill="none">
              <path
                d="M15 6H49L58 15V49L49 58H15L6 49V15L15 6Z"
                stroke="rgba(239,236,230,0.34)"
                strokeWidth="2"
              />
              <path
                d="M21 6H15L6 15V21M43 6H49L58 15V21M58 43V49L49 58H43M21 58H15L6 49V43"
                stroke="#D4B06A"
                strokeWidth="2.5"
              />
              <path
                d="M14.5 23L23.5 46L32 25.5L40.5 46L49.5 23"
                stroke="#FFFFFF"
                strokeWidth="4.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M23.5 46L32 25.5L40.5 46"
                stroke="#D4B06A"
                strokeWidth="1.8"
              />
              <polygon points="32,11 36,15 32,19 28,15" fill="#D4B06A" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  color: "#FFFFFF",
                }}
              >
                WWS
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.24em",
                  color: "#D4B06A",
                }}
              >
                WEB WORLD STUDIO
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: 15,
              color: "#D4B06A",
              letterSpacing: "0.18em",
              fontWeight: 600,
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
              fontSize: 24,
              color: "#EFECE6",
              maxWidth: 940,
              lineHeight: 1.35,
              opacity: 0.88,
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
            borderTop: "1px solid rgba(212,176,106,0.28)",
            paddingTop: 26,
            fontSize: 18,
            color: "#A8A095",
          }}
        >
          <div>New York • London • Dubai • Wah Cantt HQ</div>
          <div style={{ color: "#EFECE6" }}>wws.webworldstudio@gmail.com</div>
        </div>
      </div>
    ),
    size
  );
}
