"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";

import { SECTION_IDS } from "@/app/layouts/navLinks";
import {
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
  type Language,
} from "@/i18n/config";

// Numbers stay in Inter in the Khmer design too (see globals.css).
const NUMBER_FONT = "font-[family-name:var(--font-inter)]";

// In the Figma every photo but the first has a 30% dark gradient over it.
const INDUSTRIES = [
  { key: "residential", image: "/images/industries/residential.png", tinted: false },
  { key: "offices", image: "/images/industries/offices.png", tinted: true },
  { key: "hotels", image: "/images/industries/hotels.png", tinted: true },
  { key: "stadiums", image: "/images/industries/stadiums.png", tinted: true },
] as const;

type IndustryCardProps = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tinted: boolean;
};

// Photo (with its inset 1px frame) on top, title and description below.
const IndustryCard = ({ title, description, image, imageAlt, tinted }: IndustryCardProps) => (
  <li className="flex h-[463px] w-[600px] max-w-full flex-col gap-8 overflow-hidden rounded-2xl">
    <div className="relative min-h-0 w-full flex-1">
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="600px"
        className="object-cover"
      />
      {tinted && (
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(154.47deg,rgba(24,29,39,0.3)_12.375%,rgba(102,102,102,0.3)_76.648%)]"
        />
      )}
      <div aria-hidden className="pointer-events-none absolute inset-3 border border-[#d5d7da]" />
    </div>
    <div className="flex flex-col gap-3">
      <h3 className="text-2xl leading-8 font-medium">{title}</h3>
      <p className="text-xl leading-[30px] text-white/70">{description}</p>
    </div>
  </li>
);

// Sizes are fixed Figma pixels and never scale: 600×463 cards (600×327
// photos), 40px gaps, Figma font sizes at every width. From 1280px the cards
// sit in the 2×2 grid (1240px); the side padding, not the cards, shrinks
// between 1440px and 1280px. Narrower screens show one card per row.
export const IndustriesSection = () => {
  const { t, i18n } = useTranslation("industries");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  return (
    <section
      id={SECTION_IDS.industries}
      lang={language}
      aria-labelledby="industries-title"
      className="bg-[#0c1828] font-[family-name:var(--font-inter)] text-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[56px] px-5 py-[96px] xl:px-[clamp(20px,calc((100%-1240px)/2),100px)]">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-[40px]">
          <h2
            id="industries-title"
            className="flex min-w-0 items-start gap-[40px] font-medium xl:w-[704px] xl:shrink-0"
          >
            <span
              className={`${NUMBER_FONT} shrink-0 text-[60px] leading-[72px] tracking-[-1.2px]`}
            >
              {t("number")}
            </span>
            <span className="min-w-0 flex-1 text-[48px] leading-[60px] tracking-[-0.96px]">
              {t("title")}
            </span>
          </h2>
          <p className="min-w-0 flex-1 text-[20px] leading-8 text-white/70">{t("intro")}</p>
        </div>

        <ul className="grid grid-cols-1 justify-items-center gap-[40px] xl:grid-cols-[repeat(2,600px)] xl:justify-between">
          {INDUSTRIES.map((industry) => (
            <IndustryCard
              key={industry.key}
              title={t(`items.${industry.key}.title`)}
              description={t(`items.${industry.key}.description`)}
              image={industry.image}
              imageAlt={t(`items.${industry.key}.imageAlt`)}
              tinted={industry.tinted}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};
