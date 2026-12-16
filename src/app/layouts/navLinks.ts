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

// The office on Google Maps (the place the client chose; the tracking
// parameters of the shared link are left out). Used by every
// "Open in Google Maps" link.
export const MAPS_HREF =
  "https://www.google.com/maps/place/Dream+Guesthouse/@11.5664946,104.9206072,21z/data=!4m9!3m8!1s0x31095140b733e973:0xb5ce0a0e88c0671a!5m2!4m1!1i2!8m2!3d11.5665266!4d104.9206684!16s%2Fg%2F1hc1df_00";
