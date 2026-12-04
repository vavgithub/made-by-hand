import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/our-story", permanent: false },
      { source: "/process", destination: "/craftsmanship", permanent: false },
    ];
  },
};

export default nextConfig;
