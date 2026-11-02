import path from "node:path";
import type { NextConfig } from "next";
import { OPTIMIZED_IMAGE_HOSTS } from "./src/lib/imageHosts";
import { IFRAME_HOSTS } from "./src/lib/embedHosts";
import { LEGACY_IMAGE_PATHS } from "./src/lib/brandImages";

const isProd = process.env.NODE_ENV === "production";

// Content-Security-Policy. The public site loads Google Tag Manager, the Meta
// pixel, the LeadConnector chat/booking widgets and third-party embeds, and is
// statically generated (no per-request nonces), so its policy blocks the
// injection vectors that don't depend on script allowlists: plugins,
// <base> hijacking, framing by other sites and form posts to other origins.
const publicCsp = [
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

// The signed-in areas load no third-party scripts at all, so they get a
// strict policy: scripts and API calls only from this site (an injected
// script tag pointing elsewhere won't load, and nothing can be sent to
// another server), and they can't be framed anywhere (clickjacking).
const internalCsp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self'${isProd ? "" : " ws: wss:"}`,
  "media-src 'self' blob: https:",
  // Same embed hosts the blog sanitizer allows, so editor previews work.
  `frame-src 'self' ${IFRAME_HOSTS.map((h) => `https://${h}`).join(" ")}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // The legacy XSS auditor is gone from browsers and could itself be abused;
  // current guidance is to disable it explicitly and rely on CSP.
  { key: "X-XSS-Protection", value: "0" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), geolocation=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

const internalHeaders = [
  { key: "Content-Security-Policy", value: internalCsp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
];

const nextConfig: NextConfig = {
  // A stray package-lock.json in the user profile folder made Next guess the
  // wrong workspace root; pin it to this project.
  turbopack: { root: path.resolve(__dirname) },
  outputFileTracingRoot: path.resolve(__dirname),

  typescript: {
    ignoreBuildErrors: false,
  },
  reactStrictMode: true,

  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
    // Only these hosts go through the optimizer, so it can't be used as an
    // open image proxy. Components render other hosts unoptimized.
    remotePatterns: OPTIMIZED_IMAGE_HOSTS.map((hostname) => ({ protocol: "https" as const, hostname })),
    // Source URLs are versioned (Cloudinary), so optimized copies can be cached for a month.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },

  async redirects() {
    return [
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/blog/:slug", destination: "/blogs/:slug", permanent: true },
      {
        source: "/blogs/12-tips-to-design-the-best-dental-website",
        destination: "/blogs/15-tips-to-design-a-dental-website-that-actually-gets-patients",
        permanent: true,
      },
      {
        source: "/blogs/best-ai-features-to-add-to-a-small-business-website",
        destination: "/blogs//best-ai-features-to-add-to-a-small-business-website-in-2026",
        permanent: true,
      },
      {
        source: "/blogs/how-to-get-your-website-cited-by-ai-search-engines-2",
        destination: "/blogs/how-to-get-your-website-cited-by-ai-search-engines",
        permanent: true,
      },
      {
        source: "/blogs/10-best-ui-ux-design-tips-for-good-core-web-vitals",
        destination: "/blogs/11-best-ui-ux-design-tips-for-flawless-core-web-vitals",
        permanent: true,
      },
      {
        source: "/blogs/10-best-teamwork-tools-for-web-designers",
        destination: "/blogs/12-best-teamwork-tools-for-web-designers",
        permanent: true,
      },
      // Brand images moved from /public to Cloudinary.
      ...Object.entries(LEGACY_IMAGE_PATHS).map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },

  async rewrites() {
    return [
      // /blogs (and /blogs/[slug]) route to the existing /app/blog directory
      // — the folder stays put, only the public-facing URL changes.
      { source: "/blogs", destination: "/blog" },
      { source: "/blogs/:slug", destination: "/blog/:slug" },
    ];
  },

  async headers() {
    return [
      // Global security headers for all routes
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      // Public pages (everything except the signed-in areas and the API).
      {
        source: "/:path((?!admin|portal|client-portal|api).*)",
        headers: [{ key: "Content-Security-Policy", value: publicCsp }],
      },
      // Security headers for Next.js image optimization endpoint
      {
        source: "/_next/image(.*)",
        headers: [
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, HEAD" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      // Signed-in areas: strict CSP, never framed, never indexed, and never
      // stored by any cache (CDN, proxy or browser) since every response is
      // gated by a session cookie and holds per-user live state.
      {
        source: "/admin/:path*",
        headers: [...internalHeaders, { key: "Cache-Control", value: "no-store, must-revalidate" }],
      },
      {
        source: "/portal/:path*",
        headers: [...internalHeaders, { key: "Cache-Control", value: "no-store, must-revalidate" }],
      },
      {
        source: "/client-portal/:path*",
        headers: [...internalHeaders, { key: "Cache-Control", value: "no-store, must-revalidate" }],
      },
      {
        source: "/api/admin/:path*",
        headers: [{ key: "Cache-Control", value: "no-store, must-revalidate" }],
      },
      {
        source: "/api/portal/:path*",
        headers: [{ key: "Cache-Control", value: "no-store, must-revalidate" }],
      },
      {
        source: "/api/client-portal/:path*",
        headers: [{ key: "Cache-Control", value: "no-store, must-revalidate" }],
      },
      {
        source: "/api/cron/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

export default nextConfig;
