import { MAPS_HREF } from "@/app/layouts/navLinks";
import { languagePath, type Language } from "@/i18n/config";
import {
    CONTACT,
    HOW_WE_WORK,
    NEWS_ARTICLE_URL,
    PROPERTY_TYPES,
    SERVICES,
    SITE_DESCRIPTION,
    SITE_META,
    SITE_NAME,
    SITE_SHORT_NAME,
    SITE_URL,
} from "@/lib/site";

// Structured data (JSON-LD, schema.org) for search engines and AI assistants:
// who the company is, where it is, how to reach it, what it does, how it
// works, and the latest news. Everything here is also shown on the page.
const ORG_ID = `${SITE_URL}/#organization`;

const graph = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": ["LocalBusiness", "ProfessionalService"],
            "@id": ORG_ID,
            name: SITE_NAME,
            alternateName: [SITE_SHORT_NAME, "WinClean", "WCPM"],
            description: SITE_DESCRIPTION,
            url: SITE_URL,
            logo: `${SITE_URL}/icon.png`,
            image: `${SITE_URL}/opengraph-image.jpg`,
            telephone: CONTACT.phone,
            email: CONTACT.email,
            address: { "@type": "PostalAddress", ...CONTACT.address },
            geo: { "@type": "GeoCoordinates", ...CONTACT.geo },
            hasMap: MAPS_HREF,
            areaServed: { "@type": "City", name: "Phnom Penh", containedInPlace: { "@type": "Country", name: "Cambodia" } },
            contactPoint: {
                "@type": "ContactPoint",
                contactType: "sales",
                telephone: CONTACT.phone,
                email: CONTACT.email,
                areaServed: "KH",
                availableLanguage: ["English", "French", "Khmer"],
            },
            knowsAbout: [...SERVICES.map((service) => service.name), ...PROPERTY_TYPES],
            slogan: "Your building, kept to the highest standard",
            hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Our services",
                itemListElement: SERVICES.map((service) => ({
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: service.name,
                        description: service.description,
                        provider: { "@id": ORG_ID },
                        areaServed: "Phnom Penh",
                        audience: { "@type": "BusinessAudience", audienceType: PROPERTY_TYPES.join(", ") },
                    },
                })),
            },
        },
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: SITE_NAME,
            description: SITE_DESCRIPTION,
            publisher: { "@id": ORG_ID },
            inLanguage: ["en", "fr", "km"],
        },
        {
            "@type": "HowTo",
            "@id": `${SITE_URL}/#how-we-work`,
            name: "How Win Clean works with you",
            step: HOW_WE_WORK.map((step, index) => ({
                "@type": "HowToStep",
                position: index + 1,
                name: step.name,
                text: step.text,
            })),
        },
        {
            "@type": "NewsArticle",
            "@id": `${SITE_URL}/#news-a-one-residences`,
            headline: "Win Clean Property Management, management partner of A-One Residences",
            description:
                "On 11 November 2026, at the official opening of A-One Residences, a 34-storey building on Koh Pich, Win Clean Property Management signed a memorandum of understanding as management partner: building management and maintenance, professional cleaning and security.",
            datePublished: "2026-11-14",
            image: `${SITE_URL}/images/latest-news/ribbon-cutting.png`,
            publisher: { "@type": "Organization", name: "Fresh News" },
            author: { "@type": "Organization", name: "Fresh News" },
            url: NEWS_ARTICLE_URL,
            about: { "@id": ORG_ID },
            contentLocation: { "@type": "Place", name: "Koh Pich, Phnom Penh" },
        },
    ],
};

// The page itself: one per language (/, /fr, /km), in that language.
const webPage = (language: Language) => {
    const url = SITE_URL + languagePath(language).replace(/^\/$/, "");
    return {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: SITE_META[language].title,
        description: SITE_META[language].description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": ORG_ID },
        primaryImageOfPage: `${SITE_URL}/opengraph-image.jpg`,
        inLanguage: language,
    };
};

export function StructuredData({ language }: { language: Language }) {
    const data = { ...graph, "@graph": [...graph["@graph"], webPage(language)] };
    return (
        <script
            type="application/ld+json"
            // "<" is escaped so the text can never close the script tag.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}
