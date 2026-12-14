import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0b0d10", color: "#e9ecef" }}>
        <div style={{ fontSize: 28, color: "#9ee6b8" }}>{site.role}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ fontSize: 32, color: "#a3abb5" }}>React · Next.js · Angular · Vue · React Native</div>
        </div>
      </div>
    ),
    size,
  );
}
