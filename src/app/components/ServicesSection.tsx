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

// Rows alternate: even rows have the photo on the left, odd rows on the right.
// tagsGap is the space between the description and the tags from 1280px (40px
// only for Cleaning in the Figma, 24px for the rest). Two details follow the
// Figma mobile page: the Security title is 20px there (24px for the others)
// and the Window cleaning tags wrap within 305px.
const SERVICES = [
  { key: "cleaning", image: "/images/services/cleaning.png", tagsGap: 40 },
  { key: "windows", image: "/images/services/window-cleaning.png", mobileTagsWidth: 305 },
  { key: "security", image: "/images/services/security.png", smallMobileTitle: true },
  { key: "maintenance", image: "/images/services/maintenance.png" },
  { key: "propertyManagement", image: "/images/services/property-management.png" },
] as const;

type ServiceRowProps = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imageOnRight: boolean;
  tagsGap?: number;
  smallMobileTitle?: boolean;
  mobileTagsWidth?: number;
};

// One service. Phones: a 361×320 photo (square corners) above the text, as in
// the Figma mobile page. From 640px a 700×450 photo with rounded corners,
// beside the text from 1280px.
const ServiceRow = ({
  title,
  description,
  tags,
  image,
  imageAlt,
  imageOnRight,
  tagsGap = 24,
  smallMobileTitle = false,
  mobileTagsWidth,
}: ServiceRowProps) => (
  // Each row animates when it reaches the screen: the photo is unveiled, then
  // the title and description rise in, then the tags one after another.
  // Hovering the photo zooms it slightly inside its frame.
  <li
    data-reveal-group=""
    style={{ "--delay": "0.15s" } as CSSProperties}
    className="flex flex-col gap-6 xl:h-[450px] xl:flex-row xl:gap-[40px]"
  >
    <div
      className={`group relative aspect-[361/320] w-full shrink-0 overflow-hidden sm:aspect-[700/450] sm:rounded-2xl xl:aspect-auto xl:h-full xl:w-[700px] ${imageOnRight ? "xl:order-last" : ""}`}
    >
      <PhotoReveal plate="#1a5192">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1280px) 700px, 100vw"
          className="photo-zoom object-cover"
        />
      </PhotoReveal>
    </div>
    <div
      className="flex min-w-0 flex-1 flex-col justify-center gap-6 xl:gap-(--tags-gap) xl:py-[24px]"
      style={{ "--tags-gap": `${tagsGap}px` } as CSSProperties}
    >
      <div data-reveal-item="" className="flex flex-col gap-3">
        <h3
          className={`font-medium sm:text-[36px] sm:leading-[44px] sm:tracking-[-0.72px] ${smallMobileTitle ? "text-xl leading-[30px]" : "text-2xl leading-8"}`}
        >
          {title}
        </h3>
        <p className="text-base leading-[30px] text-white/70 sm:text-xl sm:text-white">
          {description}
        </p>
      </div>
      <ul
        className="flex max-w-(--tags-width) flex-wrap items-center gap-2 sm:max-w-none"
        style={mobileTagsWidth ? ({ "--tags-width": `${mobileTagsWidth}px` } as CSSProperties) : undefined}
      >
        {tags.map((tag) => (
          <li
            key={tag}
            data-reveal-item=""
            className="rounded-full bg-[#fafafa1a] px-3 py-[5px] text-sm leading-4 font-medium whitespace-nowrap"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  </li>
);

// Sizes are fixed Figma pixels (no var(--u) scaling).
// - Below 640px: the Figma mobile page (16px sides, 64px top and bottom,
//   24px between the header and the rows and between rows).
// - 640px to 1279px: rows stacked, with larger type.
// - From 1280px: 1240px content centred in a 1440px frame.
export const ServicesSection = () => {
  const { t, i18n } = useTranslation("services");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  return (
    <section
      id={SECTION_IDS.services}
      lang={language}
      aria-labelledby="services-title"
      className="bg-[#1a5192] font-[family-name:var(--font-inter)] text-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-16 sm:gap-16 sm:px-6 xl:gap-[96px] xl:px-[100px] xl:py-[96px]">
        <div
          data-reveal-group=""
          className="flex flex-col gap-3 sm:gap-4 xl:flex-row xl:items-start xl:gap-[40px]"
        >
          <h2
            data-reveal-heading=""
            id="services-title"
            className="flex min-w-0 items-center gap-6 font-medium xl:w-[704px] xl:shrink-0 xl:gap-[40px]"
          >
            <span
              className={`${NUMBER_FONT} shrink-0 text-[48px] leading-[60px] tracking-[-0.96px] sm:leading-[1.2] sm:tracking-[-0.02em] xl:text-[60px] xl:leading-[72px] xl:tracking-[-1.2px]`}
            >
              {t("number")}
            </span>
            <span className="min-w-0 flex-1 text-2xl leading-8 sm:text-4xl sm:leading-[1.25] sm:tracking-[-0.02em] xl:text-[48px] xl:leading-[60px] xl:tracking-[-0.96px]">
              {t("title")}
            </span>
          </h2>
          <div
            data-reveal-item=""
            className="flex min-w-0 flex-1 flex-col gap-4 text-base leading-5 text-white/70 sm:gap-2 sm:text-xl sm:leading-[30px]">
            <p className="font-medium text-white sm:text-white/70">{t("intro")}</p>
            <p>{t("introSecondary")}</p>
          </div>
        </div>

        <ul className="flex flex-col gap-6 sm:gap-14">
          {SERVICES.map((service, index) => (
            <ServiceRow
              key={service.key}
              title={t(`items.${service.key}.title`)}
              description={t(`items.${service.key}.description`)}
              tags={t(`items.${service.key}.tags`, { returnObjects: true }) as string[]}
              image={service.image}
              imageAlt={t(`items.${service.key}.imageAlt`)}
              imageOnRight={index % 2 === 1}
              tagsGap={"tagsGap" in service ? service.tagsGap : undefined}
              smallMobileTitle={"smallMobileTitle" in service}
              mobileTagsWidth={"mobileTagsWidth" in service ? service.mobileTagsWidth : undefined}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};
