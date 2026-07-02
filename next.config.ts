import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    // a stray lockfile in the home directory otherwise confuses root detection
    root: __dirname,
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
