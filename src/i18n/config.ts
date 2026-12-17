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
// French, from the client's EN-FR translation sheet.
import frNavbar from "./locales/fr/navbar.json";
import frFooter from "./locales/fr/footer.json";
import frHero from "./locales/fr/hero.json";
import frPropertyStrip from "./locales/fr/propertyStrip.json";
import frContact from "./locales/fr/contact.json";
import frAbout from "./locales/fr/about.json";
import frServices from "./locales/fr/services.json";
import frIndustries from "./locales/fr/industries.json";
import frWhyWinClean from "./locales/fr/whyWinClean.json";
import frQuoteBanner from "./locales/fr/quoteBanner.json";
import frLatestNews from "./locales/fr/latestNews.json";

export const SUPPORTED_LANGUAGES = ["en", "fr", "km"] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = "en";
export const LANGUAGE_STORAGE_KEY = "winclean-language";

export const resources = {
  en: { navbar: enNavbar, footer: enFooter, hero: enHero, propertyStrip: enPropertyStrip, about: enAbout, services: enServices, industries: enIndustries, whyWinClean: enWhyWinClean, quoteBanner: enQuoteBanner, latestNews: enLatestNews, contact: enContact },
  fr: { navbar: frNavbar, footer: frFooter, hero: frHero, propertyStrip: frPropertyStrip, about: frAbout, services: frServices, industries: frIndustries, whyWinClean: frWhyWinClean, quoteBanner: frQuoteBanner, latestNews: frLatestNews, contact: frContact },
  km: { navbar: kmNavbar, footer: kmFooter, hero: kmHero, propertyStrip: kmPropertyStrip, about: kmAbout, services: kmServices, industries: kmIndustries, whyWinClean: kmWhyWinClean, quoteBanner: kmQuoteBanner, latestNews: kmLatestNews, contact: kmContact },
} as const;

export const isSupportedLanguage = (value: unknown): value is Language =>
  SUPPORTED_LANGUAGES.includes(value as Language);

// Each language has its own URL: / (English), /fr and /km (WC-10). The page
// path of a language, and the language of a page path.
export const languagePath = (language: Language) =>
  language === DEFAULT_LANGUAGE ? "/" : `/${language}`;

// The same page in another language: "/news/x" (English) <-> "/fr/news/x".
export const localizePath = (pathname: string, from: Language, to: Language) => {
  const prefix = from === DEFAULT_LANGUAGE ? "" : `/${from}`;
  let rest = pathname.startsWith(prefix) ? pathname.slice(prefix.length) : pathname;
  if (rest === "/") rest = "";
  const path = (to === DEFAULT_LANGUAGE ? "" : `/${to}`) + rest;
  return path || "/";
};

const OPTIONS = {
  resources,
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: SUPPORTED_LANGUAGES,
  ns: ["navbar", "footer", "hero", "propertyStrip", "about", "services", "industries", "whyWinClean", "quoteBanner", "latestNews", "contact"],
  defaultNS: "navbar",
  // Resources are bundled, so initialise synchronously.
  initAsync: false,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
} as const;

// One i18next instance per language, given to the page by I18nProvider
// (app/[lang]/layout.tsx). Never switched to another language, so the server
// can render /fr and /km at the same time without mixing them up.
const instances = new Map<Language, typeof i18n>();

export const getI18n = (language: Language) => {
  let instance = instances.get(language);
  if (!instance) {
    instance = i18n.createInstance();
    void instance.init({ ...OPTIONS, lng: language });
    instances.set(language, instance);
  }
  return instance;
};

if (!i18n.isInitialized) {
  // Default instance for code outside the provider: English.
  i18n.use(initReactI18next).init({ ...OPTIONS, lng: DEFAULT_LANGUAGE });
} else {
  // i18next survives hot reloads in `next dev`, so the block above runs only
  // once. Re-register the bundles so new or edited
  // translation files are picked up without restarting the dev server.
  for (const [lng, namespaces] of Object.entries(resources)) {
    for (const [ns, bundle] of Object.entries(namespaces)) {
      i18n.addResourceBundle(lng, ns, bundle, true, true);
    }
  }
}

export default i18n;
