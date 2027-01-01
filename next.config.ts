import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain files, so GitHub Pages can serve them. Payments run separately; see server/.
  output: "export",
  trailingSlash: true,
  // GitHub Pages serves the site from /<repository>; the workflow sets this.
  basePath: process.env.BASE_PATH || undefined,
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
