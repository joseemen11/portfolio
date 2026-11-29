
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/projects", destination: "/en/projects", permanent: true },
      { source: "/projects/:slug([a-z0-9-]+)", destination: "/en/projects/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
