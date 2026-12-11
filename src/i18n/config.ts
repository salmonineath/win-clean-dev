import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enNavbar from "./locales/en/navbar.json";
import kmNavbar from "./locales/km/navbar.json";

export const SUPPORTED_LANGUAGES = ["en", "km"] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = "en";
export const LANGUAGE_STORAGE_KEY = "winclean-language";

export const resources = {
  en: { navbar: enNavbar },
  km: { navbar: kmNavbar },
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
    ns: ["navbar"],
    defaultNS: "navbar",
    // Resources are bundled, so initialise synchronously.
    initAsync: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });
}

export default i18n;
