import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  eslint: {
    ignoreDuringBuilds: true,
  },
  // Add this section if you also want to ignore TypeScript errors
  typescript: {
    ignoreBuildErrors: true,
  },
  
};

export default nextConfig;
