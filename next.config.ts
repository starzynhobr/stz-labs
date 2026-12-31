import type { NextConfig } from "next";

/**
 * O Next injeta scripts e estilos inline (hidratação, tema antes da primeira
 * pintura), então `unsafe-inline` é necessário aqui. A política ainda fecha as
 * origens externas: nada carrega de fora do próprio domínio.
 *
 * `unsafe-eval` entra só em desenvolvimento: o React usa eval() para reconstruir
 * call stacks no modo dev e nunca em produção.
 */
const isDev = process.env.NODE_ENV !== 'production';

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
];

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  // Não anunciar a stack para quem varre a internet atrás de versões conhecidas.
  poweredByHeader: false,

  // Capas do catálogo de UIs: passam pelo otimizador, então o navegador só fala com este domínio.
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'catalog.stzlabs.com', pathname: '/v1/files/**' }],
  },

  async headers() {
    return [
      {
        source: '/downloads/wallpapers/:file',
        headers: [{ key: 'Content-Disposition', value: 'attachment' }],
      },
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },

  async rewrites() {
    return [{ source: '/devcity', destination: '/devcity.html' }];
  },

  async redirects() {
    return [
      {
        source: '/projects/game-xml-translator',
        destination: '/projects/stz-xml-translator',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
