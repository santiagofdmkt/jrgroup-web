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
      { source: "/seguros/elementor-587", destination: "/seguros/seguro-de-viaje", permanent: true },
      { source: "/seguros/elementor-550", destination: "/seguros/seguro-de-sepelio", permanent: true },
      { source: "/seguros/seguros-de-salud-y-prepagas", destination: "/prepagas", permanent: true },
      { source: "/productores", destination: "/", permanent: true },
      { source: "/ahorro-e-inversion", destination: "/seguros/seguros-de-vida-y-ahorro", permanent: true },
    ];
  },
};

export default nextConfig;