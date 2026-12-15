// Page section ids. Use these for anchors so links and sections stay in sync.
// Each id must be used by exactly one element on the page.
export const SECTION_IDS = {
  about: "about",
  services: "services",
  industries: "industries",
  news: "news",
  whyWinClean: "why-win-clean",
  contact: "contact",
  requestQuote: "quote",
} as const;

export const REQUEST_QUOTE_HREF = `#${SECTION_IDS.requestQuote}`;
export const SERVICES_HREF = `#${SECTION_IDS.services}`;

// Shared by the Navbar and Footer. Labels live in src/i18n/locales/*/navbar.json.
export const NAV_LINKS = [
  { key: "links.about", href: `#${SECTION_IDS.about}` },
  { key: "links.services", href: SERVICES_HREF },
  { key: "links.industries", href: `#${SECTION_IDS.industries}` },
  { key: "links.news", href: `#${SECTION_IDS.news}` },
  { key: "links.whyWinClean", href: `#${SECTION_IDS.whyWinClean}` },
  { key: "links.contact", href: `#${SECTION_IDS.contact}` },
] as const;

// Company phone, shown in the mobile menu.
export const PHONE_DISPLAY = "012 217 312";
export const PHONE_HREF = "tel:+85512217312";
