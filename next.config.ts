import type { NextConfig } from "next";

const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), geolocation=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
];

const imageSecurityHeaders = [
  { key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' },
  { key: 'Access-Control-Allow-Origin', value: '*' },
  { key: 'Access-Control-Allow-Methods', value: 'GET, HEAD' },
  { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
];

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: true,

  poweredByHeader: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },

  async redirects() {
    return [
      { source: '/blog', destination: '/blogs', permanent: true },
      { source: '/blog/:slug', destination: '/blogs/:slug', permanent: true },
      {
        source: '/blogs/12-tips-to-design-the-best-dental-website',
        destination: '/blogs/15-tips-to-design-a-dental-website-that-actually-gets-patients',
        permanent: true,
      },
      {
        source: '/blogs/how-to-get-your-website-cited-by-ai-search-engines-2',
        destination: '/blogs/how-to-get-your-website-cited-by-ai-search-engines',
        permanent: true,
      },
      {
        source: '/blogs/10-best-ui-ux-design-tips-for-good-core-web-vitals',
        destination: '/blogs/11-best-ui-ux-design-tips-for-flawless-core-web-vitals',
        permanent: true,
      },
    ];
  },

  async rewrites() {
    return [
      // /blogs (and /blogs/[slug]) route to the existing /app/blog directory
      // — the folder stays put, only the public-facing URL changes.
      { source: '/blogs', destination: '/blog' },
      { source: '/blogs/:slug', destination: '/blog/:slug' },
    ];
  },

  async headers() {
    return [
      // Global security headers for all routes
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      // Security headers for Next.js image optimization endpoint
      {
        source: '/_next/image(.*)',
        headers: imageSecurityHeaders,
      },
      // Security headers for static images in /public
      {
        source: '/(.+)\\.(png|jpg|jpeg|gif|webp|avif|svg|ico|bmp)',
        headers: [
          { key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' },
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      // Belt-and-suspenders on top of `dynamic = 'force-dynamic'` in
      // src/app/admin/layout.tsx: explicitly forbid any shared cache (CDN,
      // reverse proxy) or browser from ever storing an admin page/API
      // response, since every one of them is gated by a session cookie.
      {
        source: '/admin/:path*',
        headers: [{ key: 'Cache-Control', value: 'no-store, must-revalidate' }],
      },
      {
        source: '/api/admin/:path*',
        headers: [{ key: 'Cache-Control', value: 'no-store, must-revalidate' }],
      },
    ];
  },
};

export default nextConfig;
