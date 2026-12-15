"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";

import { DEFAULT_LANGUAGE, isSupportedLanguage, type Language } from "@/i18n/config";


import { NAV_LINKS, REQUEST_QUOTE_HREF } from "./navLinks";

const PHONE_DISPLAY = "012 217 312";
const PHONE_HREF = "tel:+85512217312";
const MAPS_HREF =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("No. 90G, Street 154, Sangkat Boeung Raing, Khan Daun Penh, Phnom Penh, Cambodia");

// TODO: replace with the real concept comparison URL.
const CONCEPT_COMPARISON_HREF = "#";

// link-underline: a 1px line grows from the left on hover (src/app/motion.css).
const linkClass =
  "link-underline rounded-[4px] text-sm leading-5 text-white transition-colors hover:text-[#52b9ff] focus-visible:text-[#52b9ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#52b9ff]";

export const Footer = () => {
  const { t, i18n } = useTranslation("footer");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  return (
    // Below 640px the Figma mobile footer applies: 16px sides, 64px top and
    // bottom, 24px between the columns, 354px wide divider and text, 20px
    // above the prototype line. From 1024px the columns sit side by side.
    <footer
      lang={language}
      className="w-full bg-[#001736] px-4 py-16 sm:px-6 sm:pt-8 sm:pb-6 font-[family-name:var(--font-inter)] text-white lg:px-16 xl:px-[100px]"
    >
      {/* The three columns and the bottom line rise in one after another, as
          soon as the footer comes in (the bottom line is the end of the page,
          so it can't scroll up far enough to start on its own). */}
      <div data-reveal-group="" className="mx-auto flex w-full max-w-[1200px] flex-col gap-6">
        <div
          className="flex flex-col gap-6 sm:gap-10 lg:flex-row lg:items-start"
        >
          {/* Brand */}
          <div data-reveal-item="" className="flex flex-col gap-3 lg:flex-1">
            <Link href="/" className="w-fit" aria-label={t("logoAlt")}>
              <Image src="/images/footer-logo.png" alt={t("logoAlt")} width={147} height={49} />
            </Link>
            <p className="max-w-[354px] text-sm leading-5">{t("tagline")}</p>
          </div>

          {/* Menu */}
          <nav data-reveal-item="" aria-labelledby="footer-menu-title" className="flex flex-col gap-2 lg:w-[200px] xl:w-[258px]">
            <h2 id="footer-menu-title" className="text-base leading-[22px] font-semibold">
              {t("menuTitle")}
            </h2>
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.key} className="flex min-h-8 items-center">
                  <Link href={link.href} className={linkClass}>
                    {t(link.key, { ns: "navbar" })}
                  </Link>
                </li>
              ))}
              <li className="flex min-h-8 items-center">
                <Link href={REQUEST_QUOTE_HREF} className={linkClass}>
                  {t("requestQuotation")}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div data-reveal-item="" className="flex flex-col gap-3 lg:w-[300px] xl:w-[335px]">
            <h2 className="text-base leading-[22px] font-semibold">{t("contactTitle")}</h2>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2">
                <Image src="/images/footer/phone.svg" alt={t("phoneLabel")} width={24} height={24} />
                <a href={PHONE_HREF} className={`${linkClass} font-semibold`}>
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Image src="/images/footer/envelope.svg" alt={t("emailLabel")} width={24} height={24} />
                <span className="text-sm leading-5">{t("emailPending")}</span>
              </li>
              <li className="flex items-start gap-2">
                <Image src="/images/footer/location.svg" alt={t("addressLabel")} width={24} height={24} />
                <address className="text-sm leading-5 not-italic">{t("address")}</address>
              </li>
              <li className="flex items-center gap-2">
                <Image src="/images/footer/map-pin.svg" alt="" width={24} height={24} />
                <a
                  href={MAPS_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[4px] text-sm leading-4 font-medium text-white transition-colors hover:text-[#52b9ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#52b9ff]"
                >
                  {t("openInMaps")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px w-full max-w-[354px] bg-[#006495] sm:max-w-none" />

        <div
          data-reveal-item=""
          className="flex max-w-[354px] flex-col gap-5 sm:max-w-none sm:gap-3 lg:flex-row lg:items-center lg:gap-5">
          <p className="text-sm leading-4 lg:flex-1">{t("copyright")}</p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex min-h-8 items-center text-xs leading-[14px]">
              {t("prototypeLabel")}
            </span>
            <Link
              href={CONCEPT_COMPARISON_HREF}
              className="rounded-[4px] text-xs leading-4 text-[#52b9ff] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#52b9ff]"
            >
              {t("backToComparison")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
