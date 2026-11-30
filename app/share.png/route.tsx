
import { ImageResponse } from "next/og";
import { site } from "../data/portfolio";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", background: "#f3f5fb", color: "#15223d", padding: 90, fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", color: "#3446b5", fontSize: 34 }}>{site.name.toUpperCase()}</div>
      <div style={{ display: "flex", fontSize: 105, fontWeight: 700, marginTop: 23, lineHeight: 1.04 }}>Software Engineer</div>
      <div style={{ display: "flex", fontSize: 32, marginTop: 32 }}>{site.headline.en}</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
