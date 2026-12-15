import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Cache Components does not run on Cloudflare Workers yet (error 1101 / hung requests), and this
  // site does not use "use cache". Turn it on again only after OpenNext supports it.
  cacheComponents: false,
  // Keep the Workers mail library out of the Next bundle; Cloudflare bundles it itself.
  serverExternalPackages: ["worker-mailer"],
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
