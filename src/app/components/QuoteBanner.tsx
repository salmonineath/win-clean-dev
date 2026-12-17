"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";


import { REQUEST_QUOTE_HREF } from "@/app/layouts/navLinks";
import {
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
  type Language,
} from "@/i18n/config";

const POINTS = [
  { key: "company", icon: "/images/quote-banner/company.svg" },
  { key: "contract", icon: "/images/quote-banner/contract.svg" },
  { key: "contact", icon: "/images/quote-banner/contact.svg" },
] as const;

// "All in one" call-out between Services and Contact. Sizes are fixed Figma
// pixels (no var(--u) scaling).
// - Below 640px: the Figma mobile page (16px sides, 64px top and bottom,
//   24px gaps, smaller type, full-width frosted points card under the text).
// - 640px to 1279px: the points card under the text, with larger type.
// - From 1280px: 1440×484 frame, 1240px content. The points card keeps its
//   width (359px in Figma, or wider when its text needs it) and the text column
//   takes the rest (849px at 1440px), so the card is never squeezed on
//   1280-1439px laptop screens.
export const QuoteBanner = () => {
  const { t, i18n } = useTranslation("quoteBanner");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  return (
    <section
      lang={language}
      aria-labelledby="quote-banner-title"
      className="relative isolate overflow-hidden bg-[#0c1828] font-[family-name:var(--font-inter)] text-white"
    >
      {/* Phnom Penh riverside at night, darkened on the left and lightened on
          the right, then a 10% black wash, as in the Figma. */}
      {/* The photo settles from a slight zoom when the section comes in
          (data-reveal-photo with a see-through plate: no wipe here). */}
      <div
        data-reveal-photo=""
        style={{ "--plate": "transparent" } as CSSProperties}
        aria-hidden
        className="absolute inset-0 -z-10"
      >
        <Image
          src="/images/quote-banner/phnom-penh-night.png"
          alt=""
          fill
          sizes="100vw"
          // The Figma frame shows the photo slightly blurred (about 2px; the
          // effect is not in the exported code, measured from its render).
          className="object-cover blur-[2px]"
        />
        <div className="absolute inset-0 bg-linear-to-l from-white/20 to-black/20" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-16 sm:gap-8 sm:px-6 xl:min-h-[484px] xl:flex-row xl:items-center xl:px-[100px] xl:py-[96px]">
        <div
          data-reveal-group=""
          className="flex flex-col items-start gap-6 sm:gap-8 xl:min-w-0 xl:flex-1"
        >
          <p data-reveal-item="" className="text-sm leading-4 font-medium sm:text-2xl sm:leading-8">
            {t("eyebrow")}
          </p>

          <div data-reveal-item="" className="flex w-full max-w-[655px] flex-col gap-6 sm:gap-2">
            <h2
              id="quote-banner-title"
              className="text-[36px] leading-[44px] font-medium tracking-[-0.72px] sm:leading-[1.25] sm:tracking-[-0.02em] xl:text-[48px] xl:leading-[60px] xl:tracking-[-0.96px]"
            >
              {t("title")}
            </h2>
            <p className="text-base leading-5">{t("subtitle")}</p>
          </div>

          <Link
            data-reveal-item=""
            href={REQUEST_QUOTE_HREF}
            className="group flex h-12 items-center justify-center gap-2 rounded-[2px] bg-[#fbfbfb] px-[21px] py-[14px] text-sm leading-4 font-medium sm:text-lg sm:leading-6 whitespace-nowrap text-[#2565b3] shadow-[0px_0px_2px_0px_#0000001a,0px_1px_8px_0px_#0000001a] [text-shadow:0px_0.5px_4px_#0000001f] lift hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t("requestQuote")}
            <Image
              src="/images/hero/arrow-right.svg"
              alt=""
              width={20}
              height={20}
              className="arrow-nudge"
            />
          </Link>
        </div>

        {/* Dividers are the border-t on every item but the first. Below 640px
            the Figma mobile render shows the card as frosted glass with a
            faint light edge (blur and edge measured from that render). The
            card itself is never faded (that would switch its blur off while
            it animates); its points rise in one after another. */}
        <ul
          data-reveal-group=""
          style={{ "--delay": "0.25s" } as CSSProperties}
          className="flex w-full flex-col gap-3 rounded-2xl bg-black/40 px-8 py-6 max-sm:shadow-[inset_0_0_0_1px_#ffffff33] max-sm:backdrop-blur-[40px] sm:w-fit xl:w-max xl:min-w-[359px] xl:shrink-0">
          {POINTS.map((point) => (
            <li
              key={point.key}
              data-reveal-item=""
              className="flex items-center gap-5 not-first:border-t not-first:border-[#4db1e033] not-first:pt-3"
            >
              <span className="flex size-[50px] shrink-0 items-center justify-center rounded-lg bg-white">
                <Image src={point.icon} alt="" width={32} height={32} />
              </span>
              <span className="text-base leading-5 font-medium sm:text-2xl sm:leading-8 xl:whitespace-nowrap">
                {t(`points.${point.key}`)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
