// Facts about the website and the company, for search engines and AI
// assistants (metadata, sitemap, robots, structured data and llms.txt).
// Keep them the same as what the page shows (the English texts in
// src/i18n/locales/en).

// The public address of the website, without a trailing slash. Set
// NEXT_PUBLIC_SITE_URL where the site is deployed if the domain is different.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wincleanproperty.com").replace(/\/+$/, "");

// The date the home page's content last changed (YYYY-MM-DD), shown to search
// engines as <lastmod> in sitemap.xml. Change it when you change the texts
// or photos, not on every build: Google ignores a date that always changes.
export const CONTENT_UPDATED = "2026-12-16";

export const SITE_NAME = "Win Clean Property Management";
export const SITE_SHORT_NAME = "Win Clean";

// Google shows about 60 characters of a title and 160 of a description
// (WC-11): keep them within that.
export const SITE_TITLE = "Win Clean | Cleaning & Property Management, Phnom Penh";
export const SITE_DESCRIPTION =
    "Cleaning, window cleaning, security, maintenance and property management for condos, offices, hotels and stadiums in Phnom Penh. 40 years of French experience.";

// The same title and description for /fr and /km (WC-10), built from words
// the site already uses in those languages.
export const SITE_META = {
    en: {
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        ogLocale: "en_US",
        shareImageAlt: "Win Clean Property Management: cleaning, security, maintenance and property management in Phnom Penh",
    },
    fr: {
        title: "Win Clean | Nettoyage et gestion immobilière, Phnom Penh",
        description:
            "Nettoyage, vitres, sécurité, maintenance et gestion immobilière pour copropriétés, bureaux, hôtels et stades à Phnom Penh. 40 ans d'expérience française.",
        ogLocale: "fr_FR",
        shareImageAlt: "Win Clean Property Management : nettoyage, sécurité, maintenance et gestion immobilière à Phnom Penh",
    },
    km: {
        title: "Win Clean | សេវាសម្អាត និងគ្រប់គ្រងអចលនទ្រព្យ ភ្នំពេញ",
        description:
            "សេវាសម្អាត សម្អាតកញ្ចក់ សន្តិសុខ ថែទាំ និងគ្រប់គ្រងអចលនទ្រព្យ សម្រាប់ខុនដូ ការិយាល័យ សណ្ឋាគារ និងកីឡដ្ឋាន នៅភ្នំពេញ។ បទពិសោធន៍ 40 ឆ្នាំពីប្រទេសបារាំង។",
        ogLocale: "km_KH",
        shareImageAlt: "Win Clean Property Management៖ សេវាសម្អាត សន្តិសុខ ថែទាំ និងគ្រប់គ្រងអចលនទ្រព្យ នៅភ្នំពេញ",
    },
} as const;

export const CONTACT = {
    phone: "+855 12 217 312",
    email: "contact@wincleanproperty.com",
    address: {
        streetAddress: "No. 90G, Street 154, Village 10, Sangkat Boeung Raing",
        addressLocality: "Phnom Penh",
        addressRegion: "Khan Daun Penh",
        addressCountry: "KH",
    },
    // The office pin on Google Maps (MAPS_HREF in src/app/layouts/navLinks.ts).
    geo: { latitude: 11.566601, longitude: 104.9206825 },
};

// The five services and four kinds of property on the page.
export const SERVICES = [
    {
        name: "Cleaning",
        description:
            "Daily and periodic cleaning of all surfaces: lobbies, corridors, offices, rooms, car parks and shared areas.",
    },
    { name: "Window cleaning", description: "Windows, glass doors and glass walls, inside and out." },
    { name: "Security and guarding", description: "Trained guards for entrances, lobbies, car parks and patrols." },
    {
        name: "Maintenance work",
        description: "Day-to-day maintenance and small repairs, so that everything keeps working.",
    },
    {
        name: "Property management",
        description: "Lobby and reception management, with hostesses, for residential and office buildings.",
    },
];

export const PROPERTY_TYPES = ["Condominiums and residential buildings", "Offices", "Hotels", "Football stadiums"];

export const HOW_WE_WORK = [
    { name: "Request a quote", text: "Tell us about your building and what you need." },
    { name: "Site visit", text: "We visit your site to understand the areas and your expectations." },
    { name: "Proposal", text: "You receive a clear proposal with scope, schedule and price." },
    { name: "Start and follow-up", text: "Our team starts work. Your contact person follows up with you." },
];

// The Fresh News article (in Khmer) in the Latest news section.
// The news article's own page on this site (/news/..., /fr/news/...,
// /km/news/...), built from latestNews.json, and its photos.
export const NEWS_PAGE_PATH = "/news/a-one-residences";
export const NEWS_PUBLISHED = "2026-11-11";
// The date the news article page's content last changed (YYYY-MM-DD), its
// <lastmod> in sitemap.xml. Change it when you change the article's texts or
// photos (latestNews.json, NEWS_PHOTOS).
export const NEWS_UPDATED = "2026-12-16";
export const NEWS_PHOTOS = [
    { key: "ribbon", src: "/images/latest-news/ribbon-cutting.png", width: 1804, height: 872 },
    { key: "guests", src: "/images/latest-news/guests.png", width: 1358, height: 1159 },
] as const;

export const NEWS_ARTICLE_URL = "https://m.freshnews.com.kh/localnews/447687-2026-11-14-18-03-56-401";
