import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

// sitemap.xml: every public page, as absolute URLs on SITE_URL (set
// NEXT_PUBLIC_SITE_URL to the production domain).
// The site is one page: the sections (#services, #contact, #quote...) are
// parts of it, so they are not listed. English, Khmer and French share this
// one URL (the language is chosen in the browser, see src/i18n/config.ts), so
// there are no per-language URLs to list; add them here if language routes
// such as /km and /fr are added. robots.ts points crawlers to this file.
export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: SITE_URL,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
            images: [`${SITE_URL}/opengraph-image.jpg`],
        },
    ];
}
