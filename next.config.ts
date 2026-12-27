import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: { qualities: [75, 90] },
  async rewrites() {
    return [{ source: "/", destination: "/en" }];
  },
  reactCompiler: true,
};

export default nextConfig;
