import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Real case study screens live outside /public and ship only with the gated route.
  outputFileTracingIncludes: {
    "/api/vault/[...path]": ["./private/vault/**/*"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes:  [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      { source: "/work",          destination: "/",               permanent: true },
      { source: "/built-with-ai", destination: "/#built-with-ai", permanent: true },
      // Retired placeholder route; send old links to the real case study.
      { source: "/work/rewards-recognition", destination: "/work/rewards-and-recognition", permanent: true },
    ];
  },
};

export default nextConfig;
