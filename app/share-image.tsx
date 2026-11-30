
import { ImageResponse } from "next/og";
import { site, type Locale } from "./data/portfolio";

export function renderShareImage(locale: Locale) {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", background: "#f3f5fb", color: "#15223d", padding: 90, fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", color: "#3446b5", fontSize: 34 }}>{site.name.toUpperCase()}</div>
      <div style={{ display: "flex", fontSize: locale === "es" ? 90 : 105, fontWeight: 700, marginTop: 23, lineHeight: 1.04 }}>{site.role[locale]}</div>
      <div style={{ display: "flex", fontSize: 30, marginTop: 32 }}>{site.headline[locale]}</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
