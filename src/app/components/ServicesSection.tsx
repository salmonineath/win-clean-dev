"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";

import { SECTION_IDS } from "@/app/layouts/navLinks";
import {
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
  type Language,
} from "@/i18n/config";

// Numbers stay in Inter in the Khmer design too (see globals.css).
const NUMBER_FONT = "font-[family-name:var(--font-inter)]";

// Rows alternate: even rows have the photo on the left, odd rows on the right.
// tagsGap is the space between the description and the tags (40px only for
// Cleaning in the Figma, 24px for the rest).
const SERVICES = [
  { key: "cleaning", image: "/images/services/cleaning.png", tagsGap: 40 },
  { key: "windows", image: "/images/services/window-cleaning.png" },
  { key: "security", image: "/images/services/security.png" },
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
};

// One service: a 700×450 photo beside its title, description and tags.
const ServiceRow = ({
  title,
  description,
  tags,
  image,
  imageAlt,
  imageOnRight,
  tagsGap = 24,
}: ServiceRowProps) => (
  <li className="flex flex-col gap-6 xl:h-[450px] xl:flex-row xl:gap-[40px]">
    <div
      className={`relative aspect-[700/450] w-full shrink-0 overflow-hidden rounded-2xl xl:aspect-auto xl:h-full xl:w-[700px] ${imageOnRight ? "xl:order-last" : ""}`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(min-width: 1280px) 700px, 100vw"
        className="object-cover"
      />
    </div>
    <div
      className="flex min-w-0 flex-1 flex-col justify-center gap-6 xl:gap-(--tags-gap) xl:py-[24px]"
      style={{ "--tags-gap": `${tagsGap}px` } as CSSProperties}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-[36px] leading-[44px] font-medium tracking-[-0.72px]">
          {title}
        </h3>
        <p className="text-xl leading-[30px]">{description}</p>
      </div>
      <ul className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-[#fafafa1a] px-3 py-[5px] text-sm leading-4 font-medium whitespace-nowrap"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  </li>
);

// Sizes are fixed Figma pixels (no var(--u) scaling): the content is 1240px
// wide, centred in a 1440px frame. Below 1280px every row stacks.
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
      <div className="mx-auto flex max-w-[1440px] flex-col gap-16 px-6 py-16 xl:gap-[96px] xl:px-[100px] xl:py-[96px]">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-[40px]">
          <h2
            id="services-title"
            className="flex min-w-0 items-center gap-6 font-medium xl:w-[704px] xl:shrink-0 xl:gap-[40px]"
          >
            <span
              className={`${NUMBER_FONT} shrink-0 text-5xl leading-[1.2] tracking-[-0.02em] xl:text-[60px] xl:leading-[72px]`}
            >
              {t("number")}
            </span>
            <span className="min-w-0 flex-1 text-4xl leading-[1.25] tracking-[-0.02em] xl:text-[48px] xl:leading-[60px]">
              {t("title")}
            </span>
          </h2>
          <div className="flex min-w-0 flex-1 flex-col gap-2 text-xl leading-[30px] text-white/70">
            <p className="font-medium">{t("intro")}</p>
            <p>{t("introSecondary")}</p>
          </div>
        </div>

        <ul className="flex flex-col gap-14">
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
            />
          ))}
        </ul>
      </div>
    </section>
  );
};
