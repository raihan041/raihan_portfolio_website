import type { NextConfig } from "next";
import { siteConfig } from "./src/content/site";

const deployment = process.env.VERCEL_ENV;
const noindex = { key: "X-Robots-Tag", value: "noindex" };

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  /**
   * Sends the production build's own vercel.app addresses to the real domain.
   * Do not add a www redirect here. Vercel redirects between www and the bare
   * domain, and a second rule in the other direction would loop for ever.
   */
  async redirects() {
    if (deployment !== "production") return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<deployment>.+)\\.vercel\\.app" }],
        destination: `${siteConfig.url}/:path*`,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ...(deployment && deployment !== "production" ? [noindex] : []),
        ],
      },
      { source: "/search-index.json", headers: [noindex] },
    ];
  },
};

export default nextConfig;
