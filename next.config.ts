import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export to out/, served by Cloudflare Workers Static Assets (see wrangler.jsonc).
  output: "export",
  images: {
    // No image optimization server in a static export. Every <Image> already sets `unoptimized`.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
        pathname: "/gh/devicons/devicon/**",
      },
    ],
  },
};

export default nextConfig;
