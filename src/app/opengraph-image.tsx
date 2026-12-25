import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Bizzzup AI Labs — Product Design & AI Engineering Since 2021";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#03050a",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 18% 35%, rgba(41,151,255,0.2) 0%, transparent 55%), " +
              "radial-gradient(ellipse at 85% 20%, rgba(142,125,255,0.16) 0%, transparent 50%), " +
              "radial-gradient(ellipse at 65% 90%, rgba(48,209,88,0.1) 0%, transparent 50%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: "linear-gradient(90deg, #2997ff 0%, #8e7dff 50%, #30d158 100%)",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 80px",
            height: "100%",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#2997ff",
                display: "flex",
              }}
            />
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#f5f5f7",
                letterSpacing: "-0.02em",
              }}
            >
              Bizzzup AI Labs
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 880 }}>
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "#2997ff",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Product Design · AI Engineering · Since 2021
            </span>
            <div
              style={{
                fontSize: 64,
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.03em",
                color: "#f5f5f7",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span>Six years of shipping.</span>
              <span style={{ color: "#2997ff" }}>Now in production AI.</span>
            </div>
            <p style={{ fontSize: 21, color: "#a1a1a6", margin: 0, lineHeight: 1.5 }}>
              35+ brands served · Healthcare, edtech, e-commerce, manufacturing
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 10 }}>
              {["Multi-Agent AI", "Voice & RAG", "UX & Branding", "D2C Commerce"].map((tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "8px 18px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    borderRadius: 9999,
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#f5f5f7",
                    display: "flex",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
            <span style={{ color: "#a1a1a6", fontSize: 15 }}>
              India · Singapore · KSA · USA · UK · UAE
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
