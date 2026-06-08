import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";
export const alt = siteConfig.defaultTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Shared social card for Open Graph + Twitter. Generated at build time.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 60, fontWeight: 700 }}>
          <div
            style={{
              display: "flex",
              background: "#aee34e",
              color: "#37424c",
              padding: "8px 22px",
              borderRadius: "14px 0 0 14px",
            }}
          >
            &gt;Alt
          </div>
          <div
            style={{
              display: "flex",
              background: "#37424c",
              color: "#ffffff",
              padding: "8px 22px",
              borderRadius: "0 14px 14px 0",
            }}
          >
            fred_
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              color: "#37424c",
              letterSpacing: -2,
              lineHeight: 1.05,
              maxWidth: 940,
            }}
          >
            Building and Operating Digital Businesses
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#59636d", maxWidth: 920 }}>
            Software products, automation systems, and technology-driven
            ventures.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 26, color: "#59636d" }}>altfred.com</div>
          <div
            style={{
              display: "flex",
              height: 10,
              width: 120,
              background: "#aee34e",
              borderRadius: 6,
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
