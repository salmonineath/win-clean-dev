import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Security headers on every page and route (ZAP security report 2026-12-17:
// SEC-001 Content Security Policy, SEC-002 clickjacking, plus HSTS,
// X-Content-Type-Options). Static files served by Cloudflare directly get the
// same headers from public/_headers.
//
// Content Security Policy, without nonces (Next.js CSP guide): nonces would
// make every page render on each visit and undo the prerendered page cache.
// Next.js needs inline scripts and styles; outside the site, the page only
// loads Cloudflare Web Analytics and embeds Google Maps (Contact us map).
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://static.cloudflareinsights.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self'",
  `connect-src 'self' https://cloudflareinsights.com${isDev ? " ws: wss:" : ""}`,
  "frame-src https://maps.google.com https://www.google.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Clickjacking: only this site may show its pages in a frame.
  "frame-ancestors 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

export const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  // Older browsers that ignore frame-ancestors.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Browsers use https for a year after the first visit.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  /* config options here */
  // No "x-powered-by: Next.js" header: it only tells attackers what the site
  // runs on (ZAP report, low).
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  // Cache Components does not run on Cloudflare Workers yet (error 1101 / hung requests), and this
  // site does not use "use cache". Turn it on again only after OpenNext supports it.
  cacheComponents: false,
  // One 404 page for the whole site (src/app/global-not-found.tsx): the root
  // layout is per language, so there is no single layout for it.
  experimental: {
    globalNotFound: true,
  },
  // Keep the Workers mail library out of the Next bundle; Cloudflare bundles it itself.
  serverExternalPackages: ["worker-mailer"],
  // Languages have their own URLs (src/app/[lang]): English pages have no
  // prefix ("/", "/news/..."), served by the /en pages, and /en addresses
  // send visitors to the plain ones so each page has one address only (WC-10).
  //
  // The bare domain (wincleanproperty.com) sends visitors and crawlers to the
  // www address, keeping the path and query, so the site has one address and
  // one share preview (Telegram, Facebook... keep a preview per address).
  //
  // Plain http addresses go to https (ZAP report: HTTPS content available
  // over HTTP). Cloudflare tells the Worker the visitor's protocol in
  // X-Forwarded-Proto. Cloudflare's "Always Use HTTPS" setting does the same
  // at the edge.
  async redirects() {
    return [
      {
        source: "/:path*",
        // Only on the live address, never on localhost (pnpm dev is http).
        has: [
          { type: "host", value: "www.wincleanproperty.com" },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
        destination: "https://www.wincleanproperty.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "wincleanproperty.com" }],
        destination: "https://www.wincleanproperty.com/:path*",
        permanent: true,
      },
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path+", destination: "/:path+", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/news/:path+", destination: "/en/news/:path+" },
    ];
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
