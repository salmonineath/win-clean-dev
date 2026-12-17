import { MAPS_HREF } from "@/app/layouts/navLinks";
import { languagePath, type Language } from "@/i18n/config";
import {
    CONTACT,
    HOW_WE_WORK,
    PROPERTY_TYPES,
    SERVICES,
    SITE_DESCRIPTION,
    SITE_META,
    SITE_NAME,
    SITE_SHORT_NAME,
    SITE_URL,
} from "@/lib/site";

// Structured data (JSON-LD, schema.org) for search engines and AI assistants:
// who the company is, where it is, how to reach it, what it does and how it
// works. Everything here is also shown on the page. The news article
// describes itself on its own page.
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
    ],
};

// The home page itself, one per language (/, /fr, /km), in that language.
// Rendered by the home page, not the layout: other pages describe themselves.
export const homePage = (language: Language) => {
    const url = SITE_URL + languagePath(language).replace(/^\/$/, "");
    return {
        "@context": "https://schema.org",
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

export { ORG_ID };

// A JSON-LD script. "<" is escaped so the text can never close the tag.
export const JsonLd = ({ data }: { data: object }) => (
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
);

// Company, website, how we work and the latest news: the same on every page.
export function StructuredData() {
    return <JsonLd data={graph} />;
}
