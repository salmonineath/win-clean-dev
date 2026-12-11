"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  isSupportedLanguage,
  type Language,
} from "@/i18n/config";

const NAV_LINKS = [
  { key: "links.about", href: "#about" },
  { key: "links.services", href: "#services" },
  { key: "links.industries", href: "#industries" },
  { key: "links.news", href: "#news" },
  { key: "links.whyWinClean", href: "#why-win-clean" },
  { key: "links.contact", href: "#contact" },
] as const;

export const Navbar = () => {
  const { t, i18n } = useTranslation("navbar");
  const [menuOpen, setMenuOpen] = useState(false);

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  // Apply the saved language after hydration, so the server HTML (English)
  // and the first client render always match.
  useEffect(() => {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isSupportedLanguage(saved) && saved !== i18n.resolvedLanguage) {
      void i18n.changeLanguage(saved);
    }
  }, [i18n]);

  const changeLanguage = (next: Language) => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    void i18n.changeLanguage(next);
  };

  return (
    <header
      lang={language}
      className="sticky top-0 z-50 w-full bg-white/5 px-6 font-[family-name:var(--font-inter)] backdrop-blur-md lg:px-16">
      <nav className="mx-auto flex h-[88px] w-full max-w-[1400px] items-center justify-between">
        {/* Brand logo */}
        <Link href="/" className="shrink-0" aria-label={t("homeLink")}>
          <Image
            src="/images/brand-logo.png"
            alt={t("logoAlt")}
            width={176}
            height={53}
            priority
          />
        </Link>

        {/* Desktop */}
        <div className="hidden flex-1 items-center justify-end gap-10 lg:flex">
          <ul className="flex items-center gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="px-1 py-0.5 text-sm leading-4 font-medium whitespace-nowrap text-white transition-opacity hover:opacity-80"
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <LanguageSwitch language={language} onChange={changeLanguage} label={t("language")} />
            <QuoteButton label={t("requestQuote")} />
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex size-10 items-center justify-center text-white lg:hidden"
          aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-white/10 pb-6 lg:hidden">
          <ul className="flex flex-col py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="block py-3 text-sm font-medium text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between gap-3">
            <LanguageSwitch language={language} onChange={changeLanguage} label={t("language")} />
            <QuoteButton label={t("requestQuote")} />
          </div>
        </div>
      )}
    </header>
  );
};

// Each option is written in its own language, so these labels are not translated.
const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "km", label: "ខ្មែរ" },
];

const LanguageSwitch = ({
  language,
  onChange,
  label,
}: {
  language: Language;
  onChange: (language: Language) => void;
  label: string;
}) => {
  return (
    <div className="flex items-center gap-1" role="group" aria-label={label}>
      {LANGUAGE_OPTIONS.map((option, index) => {
        const active = option.value === language;
        return (
          <div key={option.value} className="flex items-center gap-1">
            {index > 0 && <span aria-hidden className="h-2.5 w-[0.5px] bg-[#d5d7da]" />}
            <button
              type="button"
              lang={option.value}
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={`flex h-9 items-center justify-center border-b-2 px-1 text-base leading-5 font-medium transition-colors ${
                active
                  ? "border-white text-white"
                  : "border-transparent text-white/70 hover:text-white"
              }`}
            >
              {option.label}
            </button>
          </div>
        );
      })}
    </div>
  );
};

const QuoteButton = ({ label }: { label: string }) => (
  <Link
    href="#contact"
    className="flex h-9 items-center justify-center rounded-[2px] bg-[#fbfbfb] px-3.5 py-2 text-sm leading-4 font-medium whitespace-nowrap text-[#2565b3] [text-shadow:0px_0.5px_4px_#0000001f] transition-colors hover:bg-white"
  >
    {label}
  </Link>
);
