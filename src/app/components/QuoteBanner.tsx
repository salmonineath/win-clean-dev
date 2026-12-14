"use client";

import Image from "next/image";
import Link from "next/link";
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
// pixels (no var(--u) scaling): 1440×484 frame, 1240px content. Below 1280px
// the points card drops under the text.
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
      <div aria-hidden className="absolute inset-0 -z-10">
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

      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-16 xl:min-h-[484px] xl:flex-row xl:items-center xl:px-[100px] xl:py-[96px]">
        <div className="flex flex-col items-start gap-8 xl:w-[849px] xl:shrink-0">
          <p className="text-2xl leading-8 font-medium">{t("eyebrow")}</p>

          <div className="flex w-full max-w-[655px] flex-col gap-2">
            <h2
              id="quote-banner-title"
              className="text-4xl leading-[1.25] font-medium tracking-[-0.02em] xl:text-[48px] xl:leading-[60px] xl:tracking-[-0.96px]"
            >
              {t("title")}
            </h2>
            <p className="text-base leading-5">{t("subtitle")}</p>
          </div>

          <Link
            href={REQUEST_QUOTE_HREF}
            className="flex h-12 items-center justify-center gap-2 rounded-[2px] bg-[#fbfbfb] px-[21px] py-[14px] text-lg leading-6 font-medium whitespace-nowrap text-[#2565b3] shadow-[0px_0px_2px_0px_#0000001a,0px_1px_8px_0px_#0000001a] [text-shadow:0px_0.5px_4px_#0000001f] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t("requestQuote")}
            <Image
              src="/images/hero/arrow-right.svg"
              alt=""
              width={20}
              height={20}
            />
          </Link>
        </div>

        {/* Dividers are the border-t on every item but the first. */}
        <ul className="flex w-full flex-col gap-3 rounded-2xl bg-black/40 px-8 py-6 sm:w-fit xl:w-auto xl:min-w-0 xl:flex-1">
          {POINTS.map((point) => (
            <li
              key={point.key}
              className="flex items-center gap-5 not-first:border-t not-first:border-[#4db1e033] not-first:pt-3"
            >
              <span className="flex size-[50px] shrink-0 items-center justify-center rounded-lg bg-white">
                <Image src={point.icon} alt="" width={32} height={32} />
              </span>
              <span className="text-2xl leading-8 font-medium xl:whitespace-nowrap">
                {t(`points.${point.key}`)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
