import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow mongoose (and its native bindings) to be bundled server-side only
  serverExternalPackages: ["mongoose"],

  // Enable strict mode for React best practices
  reactStrictMode: true,

  // Optimize images
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
