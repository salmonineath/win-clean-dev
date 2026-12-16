import type { MetadataRoute } from "next";

import { languagePath, SUPPORTED_LANGUAGES } from "@/i18n/config";
import { SITE_URL } from "@/lib/site";

// sitemap.xml: the three language pages, / (English), /fr and /km, as
// absolute URLs on SITE_URL (set NEXT_PUBLIC_SITE_URL to the production
// domain), each with the build date. The language links (hreflang) are in
// each page's <head>. The sections (#services, #contact, #quote...) are parts
// of the page, so they are not listed. robots.ts points crawlers here.
export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date().toISOString().slice(0, 10);
    return SUPPORTED_LANGUAGES.map((language) => ({
        url: SITE_URL + languagePath(language).replace(/^\/$/, ""),
        lastModified,
    }));
}
