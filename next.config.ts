import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The /aztech page only runs on faiz-marzuki.com, so the old address goes blank there.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "portfolio-faiz-flame.vercel.app" }],
        destination: "https://www.faiz-marzuki.com/:path*",
        permanent: true,
      },
    ];
  },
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
