import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static 3D page, built in the aztech-portfolio project.
  async rewrites() {
    return [{ source: "/aztech", destination: "/aztech/index.html" }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/u/67745594",
      },
      { protocol: "https", hostname: "i.scdn.co", pathname: "/image/**" },
    ],
  },
};

export default nextConfig;
