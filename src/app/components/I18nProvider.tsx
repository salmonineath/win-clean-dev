"use client";

import type { ReactNode } from "react";
import { I18nextProvider } from "react-i18next";

import { getI18n, type Language } from "@/i18n/config";

// Gives every component on the page the i18next instance of the page's
// language (/, /fr or /km), on the server and in the browser (WC-10).
export const I18nProvider = ({ language, children }: { language: Language; children: ReactNode }) => (
  <I18nextProvider i18n={getI18n(language)}>{children}</I18nextProvider>
);
