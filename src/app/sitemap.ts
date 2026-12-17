import type { MetadataRoute } from "next";

import { DEFAULT_LANGUAGE, languagePath, SUPPORTED_LANGUAGES, type Language } from "@/i18n/config";
import { CONTENT_UPDATED, NEWS_PAGE_PATH, NEWS_UPDATED, SITE_URL } from "@/lib/site";

// sitemap.xml (Next.js Metadata API): every public page in each language, as
// canonical absolute URLs on SITE_URL (NEXT_PUBLIC_SITE_URL), each with
// <loc>, <lastmod> (the date that page's content last changed: CONTENT_UPDATED
// and NEWS_UPDATED in src/lib/site.ts, as a full timestamp), <changefreq> and
// <priority>. The language links (hreflang) are in each page's <head>, not
// here, so browsers show this file as an XML tree. The sections (#about...)
// are parts of the home page, so they are not listed. robots.ts points crawlers here.

type Page = {
    path: (language: Language) => string;
    lastModified: string;
    changeFrequency: "weekly" | "monthly";
    priority: number;
};

const PAGES: Page[] = [
    { path: languagePath, lastModified: CONTENT_UPDATED, changeFrequency: "weekly", priority: 1 },
    {
        path: (language) => (language === DEFAULT_LANGUAGE ? "" : `/${language}`) + NEWS_PAGE_PATH,
        lastModified: NEWS_UPDATED,
        changeFrequency: "monthly",
        priority: 0.7,
    },
];

const absoluteUrl = (path: string) => SITE_URL + (path === "/" ? "" : path);

export default function sitemap(): MetadataRoute.Sitemap {
    return PAGES.flatMap((page) => {
        return SUPPORTED_LANGUAGES.map((language) => ({
            url: absoluteUrl(page.path(language)),
            lastModified: new Date(page.lastModified),
            changeFrequency: page.changeFrequency,
            priority: page.priority,
        }));
    });
}
