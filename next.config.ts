import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Vercel converts screenshots and AI visuals to these formats automatically.
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
