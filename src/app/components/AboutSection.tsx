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

const SMALL_METRICS = [
  { value: "5", key: "services" },
  { value: "4", key: "sectors" },
  { value: "1", key: "contact" },
] as const;

const TIMELINE = ["gestipro", "aOne", "today"] as const;

// Sizes are fixed Figma pixels (no var(--u) scaling).
// - Below 640px: the Figma mobile page (16px sides, 64px top and bottom,
//   24px between blocks, the office photo before the text, vertical timeline).
// - 640px to 1279px: the same blocks stacked, with larger type.
// - From 1280px: the desktop frame, 1240px content centred in 1440px.
export const AboutSection = () => {
  const { t, i18n } = useTranslation("about");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  return (
    <section
      id={SECTION_IDS.about}
      lang={language}
      aria-labelledby="about-title"
      className="bg-[#0c1828] font-[family-name:var(--font-inter)] text-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-16 sm:gap-12 sm:px-6 xl:gap-[56px] xl:px-[100px] xl:py-[96px]">
        {/* 01 About the company + intro */}
        <div
          data-reveal-group=""
          className="flex flex-col gap-3 sm:gap-4 xl:flex-row xl:items-start xl:gap-[40px]"
        >
          {/* Heading reveal: the number and title rise through the heading's
              bottom edge (data-reveal-heading, src/app/motion.css). */}
          <h2
            data-reveal-heading=""
            id="about-title"
            className="flex min-w-0 items-center gap-6 font-medium xl:w-[704px] xl:shrink-0 xl:gap-[40px]"
          >
            <span
              className={`${NUMBER_FONT} shrink-0 text-[48px] leading-[60px] tracking-[-0.96px] sm:leading-[1.2] sm:tracking-[-0.02em] xl:w-[66px] xl:text-[60px] xl:leading-[72px] xl:tracking-[-1.2px]`}
            >
              {t("number")}
            </span>
            <span className="min-w-0 flex-1 text-2xl leading-8 sm:text-4xl sm:leading-[1.25] sm:tracking-[-0.02em] xl:text-[48px] xl:leading-[60px] xl:tracking-[-0.96px]">
              {t("title")}
            </span>
          </h2>
          <p
            data-reveal-item=""
            className="min-w-0 flex-1 text-base leading-5 text-white/70 sm:text-xl sm:leading-[30px]"
          >
            {t("intro")}
          </p>
        </div>

        {/* About WinClean + metrics; the office photo comes first on phones,
            under the text from 640px and on the right from 1280px. */}
        <div className="flex flex-col-reverse gap-6 sm:flex-col sm:gap-10 xl:flex-row xl:items-start xl:gap-[40px]">
          <div className="flex min-w-0 flex-1 flex-col gap-6 sm:gap-10 xl:py-[24px]">
            <div data-reveal="" className="flex flex-col gap-[14px]">
              <h3 className="text-2xl leading-8 font-medium sm:text-[30px] sm:leading-[38px]">
                {t("heading")}
              </h3>
              <p className="text-sm leading-4 font-medium text-white/70 sm:text-base sm:leading-5 sm:text-white">
                {t("body")}
              </p>
              <p className="text-sm leading-4 text-white/70 sm:text-base sm:leading-5">
                {t("bodySecondary")}
              </p>
            </div>

            {/* Phones: as in the Figma mobile frame each 153.5px row starts 4px
                below its divider line (rows 157.5px with the line). */}
            <dl
              data-reveal-group=""
              className="flex flex-col gap-[5px] pt-px sm:gap-1 sm:pt-0"
            >
              <div
                data-reveal-item=""
                className="flex h-[157.5px] items-center gap-4 border-t border-[#30445a] pt-5 pr-3 pb-4 pl-4 sm:h-auto sm:pt-4 xl:h-[153.5px]">
                {/* data-count: counts up from 0 when it comes in. */}
                <dd
                  data-count=""
                  className={`${NUMBER_FONT} shrink-0 text-[60px] leading-[72px] font-medium tracking-[-1.2px]`}
                >
                  40
                </dd>
                <dt className="min-w-0 flex-1 text-base leading-5 font-medium sm:text-xl sm:leading-[30px] sm:font-normal">
                  {t("metrics.years")}
                </dt>
              </div>
              <div
                data-reveal-item=""
                className="flex h-[157.5px] items-center gap-2 border-t border-[#30445a] pt-1 sm:h-auto sm:pt-0 xl:h-[153.5px]">
                {SMALL_METRICS.map((metric) => (
                  // flex-col-reverse shows the number above its label while
                  // keeping dt first for screen readers. The ::before draws the
                  // vertical divider between metrics (31px on phones, 74px
                  // from 640px).
                  <div
                    key={metric.key}
                    className="relative flex min-w-0 flex-1 flex-col-reverse justify-end gap-4 py-4 pr-3 pl-4 not-first:before:absolute not-first:before:top-1/2 not-first:before:-left-1 not-first:before:h-[31px] not-first:before:w-px not-first:before:-translate-y-1/2 not-first:before:bg-[#30445a] sm:not-first:before:h-[74px]"
                  >
                    <dt className="text-sm leading-4 text-white/70 sm:text-base sm:leading-5">
                      {t(`metrics.${metric.key}`)}
                    </dt>
                    <dd
                      data-count=""
                      className={`${NUMBER_FONT} text-2xl leading-8 font-medium sm:text-[36px] sm:leading-[44px] sm:tracking-[-0.72px]`}
                    >
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </div>
            </dl>
          </div>

          <figure className="flex w-full max-w-[491px] shrink-0 flex-col gap-3 sm:gap-[20.458px] xl:w-[491px]">
            <div className="relative aspect-[361/640.18] w-full overflow-hidden rounded-[13.639px] sm:aspect-[491/640.175]">
              <PhotoReveal plate="#0c1828">
                <Image
                  src="/images/about/office-front.png"
                  alt={t("imageAlt")}
                  fill
                  sizes="(min-width: 540px) 491px, 100vw"
                  className="object-cover"
                />
              </PhotoReveal>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-4 border-[0.852px] border-[#d5d7da] sm:inset-[20.458px]"
              />
            </div>
            <figcaption data-reveal="" className="lead-line text-sm leading-[25.573px] sm:text-base">
              {t("imageCaption")}
            </figcaption>
          </figure>
        </div>

        {/* Our heritage + timeline */}
        <div className="flex flex-col gap-6 sm:gap-10 xl:flex-row xl:items-center xl:gap-[40px]">
          <div data-reveal="" className="flex flex-col gap-6 xl:w-[403px] xl:shrink-0">
            <p className="text-xs leading-[14px] font-medium text-white/70">
              {t("heritage.eyebrow")}
            </p>
            <div className="flex flex-col gap-3 sm:gap-[14px]">
              <h3 className="text-2xl leading-8 font-medium sm:text-[30px] sm:leading-[38px]">
                {t("heritage.heading")}
              </h3>
              <p className="text-base leading-5 text-white/70 sm:text-white">
                {t("heritage.body")}
              </p>
            </div>
          </div>

          {/* The ::before is the line through the dots: down the left on
              phones, across the top from 640px. It draws itself
              (data-reveal-draw scales it by --draw) while the dates appear
              one after another. */}
          <ol
            data-reveal-draw=""
            data-reveal-group=""
            style={{ "--delay": "0.2s", "--stagger": "160ms" } as CSSProperties}
            className="relative flex min-w-0 flex-1 flex-col gap-10 before:absolute before:inset-y-0 before:left-[5.5px] before:w-px before:origin-top before:scale-y-(--draw) before:bg-[#30445a] sm:grid sm:grid-cols-3 sm:gap-6 sm:before:inset-y-auto sm:before:top-[4.5px] sm:before:right-0 sm:before:left-2.5 sm:before:h-px sm:before:w-auto sm:before:origin-left sm:before:scale-x-(--draw) sm:before:scale-y-100"
          >
            {TIMELINE.map((item) => (
              <li key={item} data-reveal-item="" className="relative flex gap-4 sm:flex-col">
                <Image
                  src="/images/about/timeline-dot.svg"
                  alt=""
                  width={12}
                  height={12}
                  className="size-3 shrink-0"
                />
                <div className="flex min-w-0 flex-col gap-1 sm:py-4">
                  <p className="min-h-[35px] text-2xl leading-8 font-medium sm:min-h-0 sm:text-[30px] sm:leading-[38px]">
                    {t(`timeline.${item}.date`)}
                  </p>
                  <p className="text-base leading-5 font-medium">
                    {t(`timeline.${item}.name`)}
                  </p>
                  {item === "aOne" ? (
                    // -my/py: a 24px tall tap area (WCAG 2.5.8) that takes no
                    // extra room, so the timeline doesn't move (WC-18).
                    <a
                      href={`#${SECTION_IDS.news}`}
                      className="-my-1 self-start py-1 text-sm leading-4 text-white/70 underline sm:-my-0.5 sm:py-0.5 underline-offset-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base sm:leading-5"
                    >
                      {t(`timeline.${item}.detail`)}
                    </a>
                  ) : (
                    <p className="text-sm leading-4 text-white/70 sm:text-base sm:leading-5">
                      {t(`timeline.${item}.detail`)}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
