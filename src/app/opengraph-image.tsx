import { ImageResponse } from "next/og";
import { wedding } from "@/config/wedding";

export const alt = wedding.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "radial-gradient(circle at 50% 35%, #fff6df 0%, #f6e1b5 55%, #e7c084 100%)",
          color: "#812E42",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 28,
            border: "3px solid #D6AE69",
            borderRadius: 24,
            display: "flex",
          }}
        />
        <div style={{ fontSize: 28, letterSpacing: 10, color: "#A87B37", display: "flex" }}>
          SHUBH VIVAH
        </div>
        <div style={{ fontSize: 120, fontStyle: "italic", marginTop: 20, display: "flex" }}>
          {wedding.bride.name} &amp; {wedding.groom.name}
        </div>
        <div style={{ fontSize: 34, marginTop: 24, color: "#4A2A22", display: "flex" }}>
          {wedding.weddingDateLabel}
        </div>
        <div style={{ fontSize: 26, marginTop: 18, color: "#A87B37", display: "flex" }}>
          You are cordially invited
        </div>
      </div>
    ),
    size,
  );
}
