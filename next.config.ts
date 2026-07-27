import type { NextConfig } from "next";

const nextConfig = {
  // your existing config...
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  // increase api route timeout
  api: {
    responseLimit: false,
  }
}

export default nextConfig;
