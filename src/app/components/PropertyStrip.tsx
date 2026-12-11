"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";

import { REQUEST_QUOTE_HREF } from "@/app/layouts/navLinks";
import { DEFAULT_LANGUAGE, isSupportedLanguage, type Language } from "@/i18n/config";
import { selectQuotePropertyType, type QuotePropertyType } from "@/lib/quotePropertySelection";

const OPTIONS: { value: QuotePropertyType; icon: string }[] = [
  { value: "residential", icon: "/images/property/building.svg" },
  { value: "office", icon: "/images/property/office.svg" },
  { value: "hotel", icon: "/images/property/hotel.svg" },
];

// Sizes use var(--u) (one Figma pixel, see globals.css) so the strip scales
// with the hero on wide screens.
export const PropertyStrip = () => {
  const { t, i18n } = useTranslation("propertyStrip");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  return (
    <section
      lang={language}
      aria-labelledby="property-strip-title"
      className="bg-[#101f32] px-6 py-10 font-[family-name:var(--font-inter)] lg:px-[calc(100*var(--u))] lg:py-[calc(24*var(--u))]"
    >
      {/* One row from 1280px (heading left, options right, as in Figma); the heading
          column is 465px but may shrink, so a scrollbar can't push an option
          onto a second line. Below 1280px the heading sits on top. */}
      <div className="flex flex-col gap-6 lg:gap-[calc(16*var(--u))] xl:min-h-[calc(82*var(--u))] xl:flex-row xl:items-center xl:gap-[calc(24*var(--u))]">
        <div className="flex min-w-0 flex-col gap-1 lg:gap-[calc(4*var(--u))] xl:w-[calc(465*var(--u))]">
          <h2
            id="property-strip-title"
            className="text-2xl leading-8 font-medium text-white lg:text-[length:calc(30*var(--u))] lg:leading-[calc(38*var(--u))]"
          >
            {t("title")}
          </h2>
          <p className="text-lg leading-7 text-white/70 lg:text-[length:calc(20*var(--u))] lg:leading-[calc(30*var(--u))]">
            {t("subtitle")}
          </p>
        </div>

        <ul className="flex flex-col gap-2 lg:-ml-[calc(21*var(--u))] lg:flex-row lg:items-center lg:gap-[calc(24*var(--u))] xl:ml-0 xl:shrink-0">
          {OPTIONS.map((option) => (
            <li key={option.value}>
              {/* A real link, so it still scrolls to the form without JavaScript. */}
              <a
                href={REQUEST_QUOTE_HREF}
                onClick={() => selectQuotePropertyType(option.value)}
                className="group flex min-h-[52px] items-center lg:whitespace-nowrap gap-2 rounded-[2px] py-3.5 text-lg leading-6 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:min-h-[calc(52*var(--u))] lg:gap-[calc(8*var(--u))] lg:px-[calc(21*var(--u))] lg:py-[calc(14*var(--u))] lg:text-[length:calc(18*var(--u))] lg:leading-[calc(24*var(--u))]"
              >
                <Image src={option.icon} alt="" width={20} height={20} className="size-5 lg:size-[calc(20*var(--u))]" />
                <span>{t(`options.${option.value}`)}</span>
                <Image
                  src="/images/property/arrow-right.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="size-5 transition-transform group-hover:translate-x-0.5 lg:size-[calc(20*var(--u))]"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
