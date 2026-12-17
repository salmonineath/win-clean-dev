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

// Shared by the Navbar and Footer, in the order of the sections on the page.
// Labels live in src/i18n/locales/*/navbar.json.
export const NAV_LINKS = [
  { key: "links.about", href: `#${SECTION_IDS.about}` },
  { key: "links.services", href: SERVICES_HREF },
  { key: "links.industries", href: `#${SECTION_IDS.industries}` },
  { key: "links.whyWinClean", href: `#${SECTION_IDS.whyWinClean}` },
  { key: "links.news", href: `#${SECTION_IDS.news}` },
  { key: "links.contact", href: `#${SECTION_IDS.contact}` },
] as const;

// Company phone, shown in the mobile menu.
export const PHONE_DISPLAY = "012 217 312";
export const PHONE_HREF = "tel:+85512217312";

// The office on Google Maps (the place the client chose; the tracking
// parameters of the shared link are left out). Used by every
// "Open in Google Maps" link.
export const MAPS_HREF =
  "https://www.google.com/maps/place/WIN+Clean+Property/@11.566601,104.9206825,17z/data=!4m6!3m5!1s0x310951cdcb235bfb:0xa8a35601ecc304c5!8m2!3d11.566601!4d104.9206825!16s%2Fg%2F11_14ll0nr";
