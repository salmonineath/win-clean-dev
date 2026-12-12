"use client";

import { useTranslation } from "react-i18next";

import { DEFAULT_LANGUAGE, isSupportedLanguage, type Language } from "@/i18n/config";

/**
 * Translations for the contact section (src/i18n/locales/{en,km}/contact.json).
 *
 * `t` checks keys against the English file. `tKey` is for keys built from a stored
 * value, such as `options.propertyType.${value}`: TypeScript only sees a string
 * there, so those keys are not checked.
 */
export const useContactText = () => {
    const { t, i18n } = useTranslation("contact");
    const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
        ? i18n.resolvedLanguage
        : DEFAULT_LANGUAGE;
    const tKey = (key: string) => (t as unknown as (key: string) => string)(key);
    return { t, tKey, language };
};
