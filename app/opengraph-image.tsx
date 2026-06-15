import { ImageResponse } from "next/og";

export const alt = "Kikki's Cafe — Raipur's favourite comfort café";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded social-share card (also used as the Twitter image).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "64px",
          fontFamily: "Georgia, serif",
          color: "#2b1e10",
          background:
            "radial-gradient(circle at 50% 32%, #f9ecd2, #e7cda1 68%, #d6b787)",
        }}
      >
        <div
          style={{
            fontSize: 26,
            letterSpacing: 12,
            textTransform: "uppercase",
            color: "#b05e1c",
            marginBottom: 28,
          }}
        >
          Pure Veg · Raipur · Since 2015
        </div>
        <div style={{ fontSize: 116, fontWeight: 700, lineHeight: 1 }}>
          Kikki’s Cafe
        </div>
        <div style={{ fontSize: 44, marginTop: 30, color: "#5e4a33" }}>
          Raipur’s favourite comfort café
        </div>
        <div style={{ fontSize: 24, marginTop: 44, color: "#6e5a41" }}>
          Chinese · Continental · Italian · South Indian · Shakes
        </div>
      </div>
    ),
    { ...size },
  );
}
