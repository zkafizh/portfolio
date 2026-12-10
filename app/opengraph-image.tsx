import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = "Azka Hafizh — Software, AI, and creative technology";
export const size = { width: 1200, height: 630 };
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
          padding: "56px 64px",
          background: "#0A0B0C",
          color: "#F3EFE6",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "monospace",
            fontSize: 16,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#E86A33",
          }}
        >
          <span>Azka Hafizh</span>
          <span style={{ color: "#9AA0A6" }}>Portfolio</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.05, maxWidth: 900 }}>
            Software, AI, and creative technology
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.4,
              color: "#C9C4B8",
              maxWidth: 860,
              fontFamily: "sans-serif",
            }}
          >
            {profile.role} at President University — verified projects,
            credentials, and public repositories.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: 16,
            color: "#9AA0A6",
          }}
        >
          <span>zkafizh-portfolio.vercel.app</span>
          <span>github.com/zkafizh</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
