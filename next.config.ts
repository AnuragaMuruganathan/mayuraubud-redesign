import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Images are pre-sized WebP files in /public/img (see scripts/optimize-images.mjs),
  // so the Vercel Image Optimization quota is never used.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/:dir(img|brand)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
