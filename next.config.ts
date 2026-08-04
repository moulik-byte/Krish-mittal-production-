import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
  compress: true,
  webpack: (config) => {
    // face-api.js (via @tensorflow/tfjs-core's node-fetch fallback) references Node-only
    // optional modules on a code path that never actually runs for our usage (we only ever
    // call it in the browser). Without this, webpack just warns about being unable to
    // resolve them on every build — this tells it not to bother, for both bundles.
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      encoding: false,
    };
    return config;
  },
};

export default nextConfig;
