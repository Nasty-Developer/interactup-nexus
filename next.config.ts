import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 420, 640, 828, 1080, 1280, 1600, 1920],
  },
  experimental: { optimizePackageImports: ["lucide-react"] },
};

export default nextConfig;
