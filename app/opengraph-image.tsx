import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt =
  "Muhammad Azka Hafizh: software, AI, and creative technology";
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
          background: "#11100D",
          color: "#F2EDE2",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                width: 44,
                height: 44,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 2,
                background: "#2563EB",
                color: "#FFFFFF",
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              AH
            </div>
            <span
              style={{
                fontSize: 21,
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              {profile.name}
            </span>
          </div>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 15,
              color: "#AAA293",
            }}
          >
            zkafizh-portfolio.vercel.app
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                width: 52,
                height: 4,
                background: "#93B4FF",
              }}
            />
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 14,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#93B4FF",
              }}
            >
              Software builder · Informatics, President University
            </span>
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 1020,
              fontSize: 70,
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
            }}
          >
            Software, AI, and creative technology.
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 860,
              fontSize: 25,
              lineHeight: 1.4,
              color: "#CDC5B6",
            }}
          >
            Real projects, credentials, and public repositories — each shown
            with its evidence and limits.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #3A352B",
            paddingTop: 22,
            fontFamily: "monospace",
            fontSize: 15,
            color: "#AAA293",
          }}
        >
          <span>Nine case studies · twelve credential records</span>
          <span>github.com/zkafizh</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
