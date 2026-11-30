
import type { NextConfig } from "next";
import { projects } from "./app/data/projects";

const imagePaths = projects.flatMap(({ logo, visuals = [] }) => [
  ...(logo ? [logo.src] : []),
  ...visuals.map(({ src }) => src),
]);

const nextConfig: NextConfig = {
  images: {
    localPatterns: imagePaths.map((pathname) => ({ pathname, search: "" })),
  },
  async redirects() {
    return [
      { source: "/projects", destination: "/en/projects", permanent: true },
      { source: "/projects/:slug([a-z0-9-]+)", destination: "/en/projects/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
