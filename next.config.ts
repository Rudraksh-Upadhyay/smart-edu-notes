import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  experimental: {
    // exact IP from your error message
    allowedDevOrigins: ["192.168.56.1"],
  },
  
};

export default nextConfig;
