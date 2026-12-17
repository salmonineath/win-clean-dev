import { MAPS_HREF, REQUEST_QUOTE_HREF } from "@/app/layouts/navLinks";
import {
    CONTACT,
    HOW_WE_WORK,
    NEWS_ARTICLE_URL,
    NEWS_PAGE_PATH,
    PROPERTY_TYPES,
    SERVICES,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_URL,
} from "@/lib/site";

// /llms.txt (llmstxt.org): a short plain-text summary of the company for AI
// assistants and AI search (GEO). Built from the same facts as the page, at
// build time.
export const dynamic = "force-static";

export function GET() {
    const { address } = CONTACT;
    const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Win Clean Property Management (Win Clean, WCPM) takes care of buildings in Phnom Penh, Cambodia: cleaning, security, maintenance and property management, from one company. Its management team owned Groupe Gestipro in France from 1987 to 2024; that experience now serves buildings in Phnom Penh. Fresh News described it as "the first French-style property management company in Phnom Penh".

## Services

${SERVICES.map((service) => `- ${service.name}: ${service.description}`).join("\n")}

Recurring contracts, and one-time jobs when needed.

## Properties served

${PROPERTY_TYPES.map((type) => `- ${type}`).join("\n")}

## Why choose Win Clean

- 40 years of experience: from Groupe Gestipro in France to Phnom Penh.
- All in one: cleaning, security, maintenance and property management.
- Quality you can check: trained and supervised teams, regular quality checks.
- We listen: we understand your needs and meet your expectations.

## How we work

${HOW_WE_WORK.map((step, index) => `${index + 1}. ${step.name}: ${step.text}`).join("\n")}

## Latest news

- 11 November 2026: at the official opening of A-One Residences, a 34-storey building on Koh Pich, Phnom Penh, Win Clean Property Management signed a memorandum of understanding as management partner (building management and maintenance, professional cleaning and security). Source: Fresh News, 14 November 2026 (in Khmer): ${NEWS_ARTICLE_URL}

## Contact

- Phone: ${CONTACT.phone}
- Email: ${CONTACT.email}
- Office: ${address.streetAddress}, ${address.addressRegion}, ${address.addressLocality}, Cambodia
- Map: ${MAPS_HREF}
- Request a quote: ${SITE_URL}/${REQUEST_QUOTE_HREF}
- Languages: English, French, Khmer

## Website

- [Home](${SITE_URL}/): services, properties served, why Win Clean, latest news, quote request and contact.
- [Accueil, en français](${SITE_URL}/fr): the same page in French.
- [ទំព័រដើម ជាភាសាខ្មែរ](${SITE_URL}/km): the same page in Khmer.
- [News: management partner of A-One Residences](${SITE_URL}${NEWS_PAGE_PATH}): the A-One Residences news (11 November 2026), also in [French](${SITE_URL}/fr${NEWS_PAGE_PATH}) and [Khmer](${SITE_URL}/km${NEWS_PAGE_PATH}).
`;
    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
