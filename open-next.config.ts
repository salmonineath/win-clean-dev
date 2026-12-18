import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page of this site is prerendered at build time and never revalidated
// (no ISR, no "use cache"). Without an incremental cache the Worker rendered
// each page again on every visit (x-nextjs-cache: MISS), which used too much
// CPU per request: the live site answered 500 / 503 at random (QA report
// 2026-12-17, BUG-01).
//
// - staticAssetsIncrementalCache: serves the prerendered pages from the
//   Worker's static assets. `opennextjs-cloudflare deploy` (pnpm cf:deploy)
//   copies them there before uploading. Only for sites without revalidation.
// - enableCacheInterception: answers cached pages before loading the Next.js
//   server, so a visit costs much less CPU, also on cold starts.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
