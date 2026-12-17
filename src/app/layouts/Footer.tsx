"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";

import { DEFAULT_LANGUAGE, isSupportedLanguage, languagePath, type Language } from "@/i18n/config";


import { CONTACT } from "@/lib/site";
import { MAPS_HREF, NAV_LINKS, PHONE_DISPLAY, PHONE_HREF, REQUEST_QUOTE_HREF } from "./navLinks";
import { useSectionHref } from "./useSectionHref";

// The footer menu in the Figma footer's order: News before Why Win Clean (the
// navbar keeps its own order).
const FOOTER_ORDER = ["links.about", "links.services", "links.industries", "links.news", "links.whyWinClean", "links.contact"];
const FOOTER_LINKS = [...NAV_LINKS].sort((a, b) => FOOTER_ORDER.indexOf(a.key) - FOOTER_ORDER.indexOf(b.key));

// "Back to concept comparison" (Figma footer). TODO: replace with the real
// concept comparison URL.
const CONCEPT_COMPARISON_HREF = "#";


// link-underline: a 1px line grows from the left on hover (src/app/motion.css).
// py-0.5 -my-0.5: a 24px tall tap target (WCAG 2.5.8) without moving
// anything (WC-18).
const linkClass =
  "link-underline -my-0.5 rounded-[4px] py-0.5 text-sm leading-5 text-white transition-colors hover:text-[#52b9ff] focus-visible:text-[#52b9ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#52b9ff]";

export const Footer = () => {
  const { t, i18n } = useTranslation("footer");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;
  const sectionHref = useSectionHref(language);

  return (
    // Below 640px the Figma mobile footer applies: 16px sides, 64px top and
    // bottom, 24px between the columns, 354px wide divider and text, 20px
    // above the copyright line. From 1024px the columns sit side by side.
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
            <Link href={languagePath(language)} className="w-fit" aria-label={t("logoAlt")}>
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
              {FOOTER_LINKS.map((link) => (
                <li key={link.key} className="flex min-h-8 items-center">
                  <Link href={sectionHref(link.href)} className={linkClass}>
                    {t(link.key, { ns: "navbar" })}
                  </Link>
                </li>
              ))}
              <li className="flex min-h-8 items-center">
                <Link href={sectionHref(REQUEST_QUOTE_HREF)} className={linkClass}>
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
                <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                  {t("emailPending")}
                </a>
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
                  className="group -my-1 flex items-center gap-2 rounded-[4px] py-1 text-sm leading-4 font-medium text-white transition-colors hover:text-[#52b9ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#52b9ff]"
                >
                  {t("openInMaps")}
                  {/* Figma's arrow-export icon: the link opens in a new tab. */}
                  <Image
                    src="/images/footer/arrow-export.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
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
              className="-my-1 rounded-[4px] py-1 text-xs leading-4 text-[#52b9ff] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#52b9ff]"
            >
              {t("backToComparison")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
