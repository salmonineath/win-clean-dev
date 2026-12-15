"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";


import { REQUEST_QUOTE_HREF } from "@/app/layouts/navLinks";
import { DEFAULT_LANGUAGE, isSupportedLanguage, type Language } from "@/i18n/config";
import { selectQuotePropertyType, type QuotePropertyType } from "@/lib/quotePropertySelection";

const OPTIONS: { value: QuotePropertyType; icon: string }[] = [
  { value: "residential", icon: "/images/property/building.svg" },
  { value: "office", icon: "/images/property/office.svg" },
  { value: "hotel", icon: "/images/property/hotel.svg" },
];

// Below 640px the Figma mobile page applies (16px sides, 64px top and bottom,
// 20px title, 14px subtitle, 52px option rows with the arrow at the right
// edge).
// From 1024px sizes use var(--u) (one Figma pixel, see globals.css) so the
// strip scales with the hero on wide screens.
export const PropertyStrip = () => {
  const { t, i18n } = useTranslation("propertyStrip");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  return (
    <section
      lang={language}
      aria-labelledby="property-strip-title"
      className="bg-[#101f32] px-4 py-16 sm:px-6 sm:py-10 font-[family-name:var(--font-inter)] lg:px-[calc(100*var(--u))] lg:py-[calc(24*var(--u))]"
    >
      {/* One row from 1280px (heading left, options right, as in Figma); the heading
          column is 465px but may shrink, so a scrollbar can't push an option
          onto a second line. Below 1280px the heading sits on top. */}
      {/* Phones: Figma's content box is 367px in a 361px space, so the
          arrows sit 10px from the right edge (-mr-1.5). */}
      <div className="-mr-1.5 flex flex-col gap-6 sm:mr-0 lg:gap-[calc(16*var(--u))] xl:min-h-[calc(82*var(--u))] xl:flex-row xl:items-center xl:gap-[calc(24*var(--u))]">
        <div
          data-reveal=""
          className="flex min-w-0 flex-col gap-1 lg:gap-[calc(4*var(--u))] xl:w-[calc(465*var(--u))]"
        >
          <h2
            id="property-strip-title"
            className="text-xl leading-[30px] font-medium text-white sm:text-2xl sm:leading-8 lg:text-[length:calc(30*var(--u))] lg:leading-[calc(38*var(--u))]"
          >
            {t("title")}
          </h2>
          <p className="text-sm leading-4 text-white/70 sm:text-lg sm:leading-7 lg:text-[length:calc(20*var(--u))] lg:leading-[calc(30*var(--u))]">
            {t("subtitle")}
          </p>
        </div>

        <ul
          data-reveal-group=""
          style={{ "--delay": "0.1s" } as CSSProperties}
          className="flex flex-col sm:gap-2 lg:-ml-[calc(21*var(--u))] lg:flex-row lg:items-center lg:gap-[calc(24*var(--u))] xl:ml-0 xl:shrink-0">
          {OPTIONS.map((option) => (
            <li key={option.value} data-reveal-item="">
              {/* A real link, so it still scrolls to the form without JavaScript. */}
              <a
                href={REQUEST_QUOTE_HREF}
                onClick={() => selectQuotePropertyType(option.value)}
                className="group flex min-h-[52px] items-center lg:whitespace-nowrap gap-2 rounded-[2px] py-3.5 text-base leading-5 font-medium sm:text-lg sm:leading-6 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:min-h-[calc(52*var(--u))] lg:gap-[calc(8*var(--u))] lg:px-[calc(21*var(--u))] lg:py-[calc(14*var(--u))] lg:text-[length:calc(18*var(--u))] lg:leading-[calc(24*var(--u))]"
              >
                <Image src={option.icon} alt="" width={20} height={20} className="size-5 lg:size-[calc(20*var(--u))]" />
                <span className="flex-1 sm:flex-none">{t(`options.${option.value}`)}</span>
                <Image
                  src="/images/property/arrow-right.svg"
                  alt=""
                  width={20}
                  height={20}
                  className={`size-5 lg:size-[calc(20*var(--u))] arrow-nudge`}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
