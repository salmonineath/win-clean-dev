"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";

import { REQUEST_QUOTE_HREF, SERVICES_HREF } from "@/app/layouts/navLinks";
import { DEFAULT_LANGUAGE, isSupportedLanguage, type Language } from "@/i18n/config";

const BUTTON_BASE =
  "relative flex items-center justify-center gap-[calc(8*var(--u))] overflow-hidden rounded-[2px] px-[calc(21*var(--u))] py-[calc(14*var(--u))] text-[length:calc(18*var(--u))] leading-[calc(24*var(--u))] font-medium whitespace-nowrap shadow-[0px_0px_2px_0px_#0000001a,0px_1px_8px_0px_#0000001a] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export const HeroSection = () => {
  const { t, i18n } = useTranslation("hero");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  return (
    // The negative margin pulls the photo up behind the sticky navbar, as in the
    // design. It is at least 810 design pixels tall (the Figma frame) and always
    // reaches the bottom of the window.
    <section
      lang={language}
      aria-labelledby="hero-title"
      className="relative isolate -mt-[var(--header-h)] flex min-h-svh flex-col font-[family-name:var(--font-inter)] lg:min-h-[max(100svh,calc(810*var(--u)))]"
    >
      <Image
        src="/images/hero/lobby.png"
        alt={t("imageAlt")}
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />

      {/* The panel is centred in the space below the header: 140px above and below
          it in the Figma frame, about 28% from the top. At 1440px it sits 100px
          (7%) from the left and is 658px (45.7%) wide; both scale with --u. */}
      <div className="flex flex-1 flex-col justify-center px-6 pt-[calc(var(--header-h)+48px)] pb-12 lg:px-[calc(100*var(--u))] lg:pt-[calc(var(--header-h)+calc(48*var(--u)))] lg:pb-[calc(48*var(--u))]">
        <div className="w-full bg-[#1a5192] px-6 py-10 sm:w-fit sm:px-[calc(64*var(--u))] sm:py-[calc(56*var(--u))]">
          <div className="flex w-full flex-col gap-8 sm:w-[calc(530*var(--u))] sm:gap-[calc(32*var(--u))]">
            <p className="text-[15px] leading-5 font-semibold tracking-[-0.23px] text-white sm:text-[length:calc(15*var(--u))] sm:leading-[calc(20*var(--u))]">
              {t("eyebrow")}
            </p>

            <div className="flex flex-col gap-3.5 sm:gap-[calc(14*var(--u))]">
              <h1
                id="hero-title"
                // max-w-[11em] keeps the Figma line break ("…kept to / the highest
                // standard") even when the panel is wider than 658px.
                className="max-w-[11em] text-4xl leading-[44px] font-medium tracking-[-0.02em] text-white sm:text-[length:calc(48*var(--u))] sm:leading-[1.25]"
              >
                {t("title")}
              </h1>
              <p className="text-lg leading-7 text-white/70 sm:text-[length:calc(20*var(--u))] sm:leading-[1.5]">
                {t("subtitle")} <FrenchFlag />
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 sm:gap-[calc(24*var(--u))]">
              <Link
                href={REQUEST_QUOTE_HREF}
                className={`${BUTTON_BASE} bg-white text-[#2565b3] [text-shadow:0px_0.5px_4px_#0000001f] hover:bg-[#eef4fb]`}
              >
                {t("requestQuote")}
                <Image src="/images/hero/arrow-right.svg" alt="" width={20} height={20} className="size-[calc(20*var(--u))]" />
              </Link>

              <Link href={SERVICES_HREF} className={`${BUTTON_BASE} group text-white`}>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[#171717] mix-blend-plus-lighter transition-colors group-hover:bg-[#262626]"
                />
                <span className="relative">{t("ourServices")}</span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/15 ring-inset"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Drawn instead of the 🇫🇷 emoji, which shows as the letters "FR" on Windows
// and many Linux systems.
const FrenchFlag = () => (
  <svg
    aria-hidden
    viewBox="0 0 3 2"
    className="ml-0.5 inline-block h-[0.7em] w-auto rounded-[1px] align-baseline"
  >
    <rect width="1" height="2" fill="#002654" />
    <rect x="1" width="1" height="2" fill="#ffffff" />
    <rect x="2" width="1" height="2" fill="#ce1126" />
  </svg>
);
