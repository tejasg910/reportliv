import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Reportiv — Stop spending 12 hours a month on client reports";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background: "#FAFAF7",
          padding: "80px",
        }}
      >
        {/* Top: wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: "#FF5C1F",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: 28,
              fontFamily: "serif",
              color: "#1A1A1A",
              fontWeight: 400,
            }}
          >
            Reportiv
          </span>
        </div>

        {/* Bottom: text block */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: 80,
              fontFamily: "serif",
              fontWeight: 400,
              color: "#1A1A1A",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              maxWidth: 900,
            }}
          >
            Stop spending 12 hours a month on client reports.
          </div>
          <div
            style={{
              fontSize: 32,
              fontFamily: "sans-serif",
              color: "#6B6B66",
              fontWeight: 400,
            }}
          >
            Reportiv — AI-generated monthly reports for agencies
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
