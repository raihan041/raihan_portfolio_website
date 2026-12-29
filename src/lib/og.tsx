import "server-only";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { logo } from "@/lib/logo";

export const ogSize = { width: 1200, height: 630 };

export function renderOgImage(title: string, detail: string) {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        background: "#0b1120",
        color: "#f8fafc",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 32 }}>
        <svg width="64" height="64" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="7.5" fill="#1e293b" />
          <path d={logo.top} stroke={logo.topColor} strokeWidth={logo.strokeWidth} />
          <path d={logo.bottom} stroke={logo.bottomColor} strokeWidth={logo.strokeWidth} />
        </svg>
        {profile.name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: title.length > 60 ? 60 : 72, lineHeight: 1.1, letterSpacing: -2 }}>
          {title}
        </div>
        <div style={{ fontSize: 32, color: "#a5b3c8", lineHeight: 1.35 }}>{detail}</div>
      </div>
    </div>,
    ogSize,
  );
}
