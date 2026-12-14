import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  devIndicators: false,
  allowedDevOrigins: ["192.168.1.161"],
  turbopack: { root: __dirname },
  images: { unoptimized: true },
};

export default config;

