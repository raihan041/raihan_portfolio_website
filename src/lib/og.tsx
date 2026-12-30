import "server-only";
import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { siteConfig } from "@/content/site";
import { getProfilePhoto } from "./images";
import { logo } from "./logo";

export const ogSize = { width: 1200, height: 630 };

/** The image renderer needs the file itself. It reads JPEG and PNG only. */
function photoData(): string | undefined {
  const photo = getProfilePhoto();
  if (!photo || !/\.(jpe?g|png)$/i.test(photo)) return undefined;
  const file = fs.readFileSync(path.join(process.cwd(), "public", photo));
  return `data:image/${/png$/i.test(photo) ? "png" : "jpeg"};base64,${file.toString("base64")}`;
}

/** The branded sharing image. The home page version also shows the photograph. */
export function renderOgImage(title: string, detail: string, { photo = false } = {}) {
  const portrait = photo ? photoData() : undefined;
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
      <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
        {portrait && (
          // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
          <img src={portrait} width={260} height={260} style={{ borderRadius: 32 }} />
        )}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 24 }}>
          <div
            style={{
              fontSize: photo || title.length > 60 ? 60 : 72,
              lineHeight: 1.1,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 32, color: "#a5b3c8", lineHeight: 1.35 }}>{detail}</div>
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 28, color: logo.bottomColor }}>
        {new URL(siteConfig.url).host}
      </div>
    </div>,
    ogSize,
  );
}
