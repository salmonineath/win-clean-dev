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
  // Languages have their own URLs (src/app/[lang]): English pages have no
  // prefix ("/", "/news/..."), served by the /en pages, and /en addresses
  // send visitors to the plain ones so each page has one address only (WC-10).
  //
  // The bare domain (wincleanproperty.com) sends visitors and crawlers to the
  // www address, keeping the path and query, so the site has one address and
  // one share preview (Telegram, Facebook... keep a preview per address).
  async redirects() {
    return [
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
