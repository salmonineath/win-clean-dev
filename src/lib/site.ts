// Facts about the website and the company, for search engines and AI
// assistants (metadata, sitemap, robots, structured data and llms.txt).
// Keep them the same as what the page shows (the English texts in
// src/i18n/locales/en).

// The public address of the website, without a trailing slash. Set
// NEXT_PUBLIC_SITE_URL where the site is deployed if the domain is different.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wincleanproperty.com").replace(/\/+$/, "");

export const SITE_NAME = "Win Clean Property Management";
export const SITE_SHORT_NAME = "Win Clean";

// About 155 characters: the text search engines show under the title.
export const SITE_TITLE = "Win Clean Property Management | Cleaning, security and property management in Phnom Penh";
export const SITE_DESCRIPTION =
    "Cleaning, window cleaning, security, maintenance and property management for condominiums, offices, hotels and stadiums in Phnom Penh, with 40 years of experience from France.";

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
    geo: { latitude: 11.5665266, longitude: 104.9206684 },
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
export const NEWS_ARTICLE_URL = "https://m.freshnews.com.kh/localnews/447687-2026-11-14-18-03-56-401";
