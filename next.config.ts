import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Pin the workspace root: a stray parent-directory lockfile otherwise makes
  // Next infer the wrong root.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
