import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Redirecciones 301 de las URLs del WordPress viejo (relevadas 08/12/2026)
  async redirects() {
    return [
      { source: "/blog/:path*", destination: "/", permanent: true },
      { source: "/seguros/:path*", destination: "/", permanent: true },
      { source: "/productores", destination: "/", permanent: true },
      { source: "/ahorro-e-inversion", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;