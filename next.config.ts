import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NOTE: cacheComponents/partialPrefetching intentionally off — this app
  // uses classic ISR (fetch revalidate) so unknown property ids return a
  // true 404 status instead of a streamed 200 shell.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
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
