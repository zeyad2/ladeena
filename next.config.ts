import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    return [{ source: "/", destination: "/en" }];
  },
  reactCompiler: true,
};

export default nextConfig;
