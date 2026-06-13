import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow larger file uploads (50MB)
  experimental: {
    serverActions: {
      bodySizeLimit: "52mb",
    },
  },
  // Allow model-viewer custom element without warnings
  reactStrictMode: true,
  allowedDevOrigins: [
    "10.70.132.69",
    "10.70.132.69:3000",
    "*.lhr.life",
    "*.loca.lt"
  ],
};

export default nextConfig;
