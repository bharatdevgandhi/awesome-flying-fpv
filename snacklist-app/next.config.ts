import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.grofers.com',
      },
      {
        protocol: 'https',
        hostname: '**.blinkit.com',
      },
    ],
  },
};

export default nextConfig;
