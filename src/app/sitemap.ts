import type { MetadataRoute } from "next";

import { languagePath, SUPPORTED_LANGUAGES } from "@/i18n/config";
import { SITE_URL } from "@/lib/site";

// sitemap.xml: every public page, as absolute URLs on SITE_URL (set
// NEXT_PUBLIC_SITE_URL to the production domain).
// The site is one page in three languages: / (English), /fr and /km. Each
// entry lists the other languages (hreflang), like the pages themselves. The
// sections (#services, #contact, #quote...) are parts of the page, so they are
// not listed. robots.ts points crawlers to this file.
const url = (path: string) => SITE_URL + path.replace(/^\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
    const languages = {
        ...Object.fromEntries(SUPPORTED_LANGUAGES.map((language) => [language, url(languagePath(language))])),
        "x-default": url("/"),
    };
    return SUPPORTED_LANGUAGES.map((language) => ({
        url: url(languagePath(language)),
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 1,
        alternates: { languages },
        images: [`${SITE_URL}/opengraph-image.jpg`],
    }));
}
