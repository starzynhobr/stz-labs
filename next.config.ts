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
const cloudflare = process.env.STZ_CLOUDFLARE === '1';

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${cloudflare ? ' https://static.cloudflareinsights.com' : ''}${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  // Na Cloudflare as imagens vão sem otimizador, e as capas do catálogo saem direto da origem delas.
  `img-src 'self' data: blob:${cloudflare ? ' https://catalog.stzlabs.com' : ''}`,
  "font-src 'self' data:",
  `connect-src 'self'${cloudflare ? ' https://cloudflareinsights.com' : ''}`,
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
  ...(cloudflare && { env: { STZ_CLOUDFLARE: '1', STZ_SITE_URL: process.env.STZ_SITE_URL || 'https://tropa.stzlabs.com', WALLPAPER_ASSET_BASE: process.env.WALLPAPER_ASSET_BASE || 'https://github.com/starzynhobr/stz-labs/releases/download/wallpapers-v1/' } }),

  // Capas do catálogo de UIs: passam pelo otimizador, então o navegador só fala com este domínio.
  images: {
    unoptimized: cloudflare,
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
