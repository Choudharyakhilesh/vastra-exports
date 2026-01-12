import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ["images.unsplash.com", "backend.vastraexports.com"], // 👈 add this
  },
};

export default nextConfig;
