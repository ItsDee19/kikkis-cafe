import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // TODO: when wiring real licensed photos from a remote host (CDN/Cloudinary),
    // add remotePatterns here. Local /public photos need no config.
  },
};

export default nextConfig;
