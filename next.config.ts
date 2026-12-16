import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
  // Languages have their own URLs (src/app/[lang]): English is the plain "/",
  // served by the /en page, and /en itself sends visitors back to "/" so each
  // page has one address only (WC-10).
  async redirects() {
    return [{ source: "/en", destination: "/", permanent: true }];
  },
  async rewrites() {
    return [{ source: "/", destination: "/en" }];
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
