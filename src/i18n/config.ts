import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enNavbar from "./locales/en/navbar.json";
import kmNavbar from "./locales/km/navbar.json";
import enFooter from "./locales/en/footer.json";
import kmFooter from "./locales/km/footer.json";
import enHero from "./locales/en/hero.json";
import kmHero from "./locales/km/hero.json";
import enPropertyStrip from "./locales/en/propertyStrip.json";
import kmPropertyStrip from "./locales/km/propertyStrip.json";
import enContact from "./locales/en/contact.json";
import kmContact from "./locales/km/contact.json";
import enAbout from "./locales/en/about.json";
import kmAbout from "./locales/km/about.json";
import enServices from "./locales/en/services.json";
import kmServices from "./locales/km/services.json";
import enIndustries from "./locales/en/industries.json";
import kmIndustries from "./locales/km/industries.json";
import enWhyWinClean from "./locales/en/whyWinClean.json";
import kmWhyWinClean from "./locales/km/whyWinClean.json";
import enQuoteBanner from "./locales/en/quoteBanner.json";
import kmQuoteBanner from "./locales/km/quoteBanner.json";
import enLatestNews from "./locales/en/latestNews.json";
import kmLatestNews from "./locales/km/latestNews.json";

export const SUPPORTED_LANGUAGES = ["en", "km"] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = "en";
export const LANGUAGE_STORAGE_KEY = "winclean-language";

export const resources = {
  en: { navbar: enNavbar, footer: enFooter, hero: enHero, propertyStrip: enPropertyStrip, about: enAbout, services: enServices, industries: enIndustries, whyWinClean: enWhyWinClean, quoteBanner: enQuoteBanner, latestNews: enLatestNews, contact: enContact },
  km: { navbar: kmNavbar, footer: kmFooter, hero: kmHero, propertyStrip: kmPropertyStrip, about: kmAbout, services: kmServices, industries: kmIndustries, whyWinClean: kmWhyWinClean, quoteBanner: kmQuoteBanner, latestNews: kmLatestNews, contact: kmContact },
} as const;

export const isSupportedLanguage = (value: unknown): value is Language =>
  SUPPORTED_LANGUAGES.includes(value as Language);

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    // Always start in English so the server HTML and the first client render
    // match. The saved language is applied after hydration (see Navbar).
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: SUPPORTED_LANGUAGES,
    ns: ["navbar", "footer", "hero", "propertyStrip", "about", "services", "industries", "whyWinClean", "quoteBanner", "latestNews", "contact"],
    defaultNS: "navbar",
    // Resources are bundled, so initialise synchronously.
    initAsync: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });
} else {
  // i18next is a singleton that survives hot reloads in `next dev`, so the
  // block above runs only once. Re-register the bundles so new or edited
  // translation files are picked up without restarting the dev server.
  for (const [lng, namespaces] of Object.entries(resources)) {
    for (const [ns, bundle] of Object.entries(namespaces)) {
      i18n.addResourceBundle(lng, ns, bundle, true, true);
    }
  }
}

export default i18n;
