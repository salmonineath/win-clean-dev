"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";

import { PhotoReveal } from "@/app/components/motion/PhotoReveal";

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
  // Seconds to wait before animating, so side-by-side cards follow each other.
  delay: number;
};

// Photo (with its inset 1px frame) on top, title and description below.
// Phones: full width, square corners, 24px gap and smaller type (Figma mobile
// page). From 1280px: 600×463 with rounded corners.
// Each card animates as it reaches the screen: the photo is unveiled, then the
// text rises in. Hover: the card lifts 4px and its photo zooms slightly.
const IndustryCard = ({ title, description, image, imageAlt, tinted, delay }: IndustryCardProps) => (
  <li
    data-reveal-group=""
    style={{ "--delay": `${delay + 0.2}s` } as CSSProperties}
    className="group lift [--lift:4px] flex h-[463px] w-full flex-col gap-6 overflow-hidden sm:w-[600px] sm:max-w-full sm:gap-8 sm:rounded-2xl">
    {/* From 640px the photo keeps its Figma height (327px) whatever the
        language: a shorter translation leaves space under the text instead
        of making the photo taller. It only gives way if a text runs longer. */}
    <div className="relative min-h-0 w-full flex-1 overflow-hidden sm:flex-[0_1_327px]">
      <PhotoReveal plate="#0c1828" delay={delay}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 640px) 600px, 100vw"
          className="photo-zoom object-cover"
        />
      </PhotoReveal>
      {tinted && (
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(154.47deg,rgba(24,29,39,0.3)_12.375%,rgba(102,102,102,0.3)_76.648%)]"
        />
      )}
      <div aria-hidden className="pointer-events-none absolute inset-3 border border-[#d5d7da]" />
    </div>
    <div data-reveal-item="" className="flex flex-col gap-3">
      <h3 className="text-base leading-5 font-medium sm:text-2xl sm:leading-8">{title}</h3>
      <p className="text-sm leading-4 text-white/70 sm:text-xl sm:leading-[30px]">
        {description}
      </p>
    </div>
  </li>
);

// Sizes are fixed Figma pixels and never scale: 600×463 cards (600×327
// photos), 40px gaps, Figma font sizes at every width. From 1280px the cards
// sit in the 2×2 grid (1240px); the side padding, not the cards, shrinks
// between 1440px and 1280px. Narrower screens show one card per row; below
// 640px the Figma mobile page applies (16px sides, 64px top and bottom, 24px
// gaps, 48px number with a 24px title).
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
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-16 sm:gap-[56px] sm:px-5 sm:py-[96px] xl:px-[clamp(20px,calc((100%-1240px)/2),100px)]">
        <div
          data-reveal-group=""
          className="flex flex-col gap-3 sm:gap-4 xl:flex-row xl:items-start xl:gap-[40px]"
        >
          <h2
            data-reveal-heading=""
            id="industries-title"
            className="flex h-[60px] min-w-0 items-center gap-6 font-medium sm:h-auto sm:items-start sm:gap-[40px] xl:w-[704px] xl:shrink-0"
          >
            <span
              className={`${NUMBER_FONT} shrink-0 text-[48px] leading-[60px] tracking-[-0.96px] sm:text-[60px] sm:leading-[72px] sm:tracking-[-1.2px]`}
            >
              {t("number")}
            </span>
            <span className="min-w-0 flex-1 text-2xl leading-8 sm:text-[48px] sm:leading-[60px] sm:tracking-[-0.96px]">
              {t("title")}
            </span>
          </h2>
          <p
            data-reveal-item=""
            className="min-w-0 flex-1 text-base leading-5 text-white/70 sm:text-[20px] sm:leading-8"
          >
            {t("intro")}
          </p>
        </div>

        <ul className="grid grid-cols-1 justify-items-center gap-6 sm:gap-[40px] xl:grid-cols-[repeat(2,600px)] xl:justify-between">
          {INDUSTRIES.map((industry, index) => (
            <IndustryCard
              key={industry.key}
              title={t(`items.${industry.key}.title`)}
              description={t(`items.${industry.key}.description`)}
              image={industry.image}
              imageAlt={t(`items.${industry.key}.imageAlt`)}
              tinted={industry.tinted}
              delay={(index % 2) * 0.12}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};
