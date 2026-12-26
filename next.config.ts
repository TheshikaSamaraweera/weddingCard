import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Without this, browsers re-check each preloaded image before showing it
  async headers() {
    return [
      {
        source: "/:file(bg-.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
