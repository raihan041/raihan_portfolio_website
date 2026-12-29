import "server-only";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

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
        <div
          style={{
            display: "flex",
            width: 48,
            height: 48,
            borderRadius: 48,
            border: "10px solid #3b82f6",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#14b8a6" }} />
        </div>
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
