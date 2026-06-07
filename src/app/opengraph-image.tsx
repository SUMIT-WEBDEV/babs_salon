import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/siteConfig";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          backgroundColor: "#14110e",
          backgroundImage:
            "radial-gradient(circle at 75% 30%, rgba(201,168,106,0.35), transparent 55%)",
          color: "#f5f1e8",
          fontFamily: "serif",
          textAlign: "center",
          padding: "80px",
        }}
      >
        <div
          style={{
            fontSize: 30,
            letterSpacing: 12,
            textTransform: "uppercase",
            color: "#c9a86a",
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 92,
            lineHeight: 1.05,
          }}
        >
          {siteConfig.tagline}
        </div>
        <div
          style={{
            marginTop: 40,
            height: 2,
            width: 180,
            background:
              "linear-gradient(90deg, transparent, #c9a86a, transparent)",
          }}
        />
        <div
          style={{
            marginTop: 36,
            fontSize: 30,
            color: "#b8ad97",
            fontFamily: "sans-serif",
          }}
        >
          Hair · Makeup · Skin · Nails
        </div>
      </div>
    ),
    { ...size },
  );
}
