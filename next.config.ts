import type { NextConfig } from "next";
import { redirecionamentos } from "./src/redirecionamentos";

const nextConfig: NextConfig = {
  output: 'standalone',
  async redirects() {
    return redirecionamentos;
  },
  async rewrites() {
    return {
      // "fallback" roda só depois das rotas dinâmicas (ex.: /api/products/[id]).
      // Como "afterFiles" (o padrão), o proxy engolia essas rotas antes delas.
      fallback: [
        { source: '/api/:path*', destination: 'http://api:8080/:path*' },
      ],
    };
  },
};

export default nextConfig;
