// Page section ids. Use these for anchors so links and sections stay in sync.
export const SECTION_IDS = {
  services: "services",
  requestQuote: "request-quote",
} as const;

export const REQUEST_QUOTE_HREF = `#${SECTION_IDS.requestQuote}`;
export const SERVICES_HREF = `#${SECTION_IDS.services}`;

// Shared by the Navbar and Footer. Labels live in src/i18n/locales/*/navbar.json.
export const NAV_LINKS = [
  { key: "links.about", href: "#about" },
  { key: "links.services", href: SERVICES_HREF },
  { key: "links.industries", href: "#industries" },
  { key: "links.news", href: "#news" },
  { key: "links.whyWinClean", href: "#why-win-clean" },
  { key: "links.contact", href: "#contact" },
] as const;
