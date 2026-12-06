import type { NextConfig } from "next";
import { SITE_HOST } from "./src/lib/seo";

const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig: NextConfig = {
  // Keep metadata in the initial head for every client, including social scrapers.
  htmlLimitedBots: /.*/,
  async rewrites() {
    return {
      fallback: [{ source: "/:key([A-Za-z0-9-]{8,128}).txt", destination: "/indexnow-key/:key" }],
    };
  },
  async headers() {
    return [
      { source: "/:path*", missing: [{ type: "host", value: SITE_HOST.replaceAll(".", "\\.") }], headers: noindex },
      { source: "/admin/:path*", headers: noindex },
      { source: "/unauthorized", headers: noindex },
      { source: "/__clerk/:path*", headers: noindex },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
