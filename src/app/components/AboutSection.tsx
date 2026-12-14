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

const SMALL_METRICS = [
  { value: "5", key: "services" },
  { value: "4", key: "sectors" },
  { value: "1", key: "contact" },
] as const;

const TIMELINE = ["gestipro", "aOne", "today"] as const;

// Sizes are fixed Figma pixels (no var(--u) scaling): the content is 1240px
// wide, centred in a 1440px frame. Below 1280px everything stacks.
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
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-6 py-16 xl:gap-[56px] xl:px-[100px] xl:py-[96px]">
        {/* 01 About the company + intro */}
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-[40px]">
          <h2
            id="about-title"
            className="flex min-w-0 items-center gap-6 font-medium xl:w-[704px] xl:shrink-0 xl:gap-[40px]"
          >
            <span
              className={`${NUMBER_FONT} shrink-0 text-5xl leading-[1.2] tracking-[-0.02em] xl:w-[66px] xl:text-[60px] xl:leading-[72px]`}
            >
              {t("number")}
            </span>
            <span className="min-w-0 flex-1 text-4xl leading-[1.25] tracking-[-0.02em] xl:text-[48px] xl:leading-[60px]">
              {t("title")}
            </span>
          </h2>
          <p className="min-w-0 flex-1 text-xl leading-[30px] text-white/70">
            {t("intro")}
          </p>
        </div>

        {/* About WinClean + metrics, office photo on the right */}
        <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:gap-[40px]">
          <div className="flex min-w-0 flex-1 flex-col gap-10 xl:py-[24px]">
            <div className="flex flex-col gap-[14px]">
              <h3 className="text-[30px] leading-[38px] font-medium">
                {t("heading")}
              </h3>
              <p className="text-base leading-5 font-medium">{t("body")}</p>
              <p className="text-base leading-5 text-white/70">
                {t("bodySecondary")}
              </p>
            </div>

            <dl className="flex flex-col gap-1">
              <div className="flex items-center gap-4 border-t border-[#30445a] py-4 pr-3 pl-4 xl:h-[153.5px]">
                <dd
                  className={`${NUMBER_FONT} shrink-0 text-[60px] leading-[72px] font-medium tracking-[-1.2px]`}
                >
                  40
                </dd>
                <dt className="min-w-0 flex-1 text-xl leading-[30px]">
                  {t("metrics.years")}
                </dt>
              </div>
              <div className="flex items-center gap-2 border-t border-[#30445a] xl:h-[153.5px]">
                {SMALL_METRICS.map((metric) => (
                  // flex-col-reverse shows the number above its label while
                  // keeping dt first for screen readers. The ::before draws the
                  // 74px vertical divider between metrics.
                  <div
                    key={metric.key}
                    className="relative flex min-w-0 flex-1 flex-col-reverse justify-end gap-4 py-4 pr-3 pl-4 not-first:before:absolute not-first:before:top-1/2 not-first:before:-left-1 not-first:before:h-[74px] not-first:before:w-px not-first:before:-translate-y-1/2 not-first:before:bg-[#30445a]"
                  >
                    <dt className="text-base leading-5 text-white/70">
                      {t(`metrics.${metric.key}`)}
                    </dt>
                    <dd
                      className={`${NUMBER_FONT} text-[36px] leading-[44px] font-medium tracking-[-0.72px]`}
                    >
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </div>
            </dl>
          </div>

          <figure className="flex w-full max-w-[491px] shrink-0 flex-col gap-[20.458px] xl:w-[491px]">
            <div className="relative aspect-[491/640.175] w-full overflow-hidden rounded-[13.639px]">
              <Image
                src="/images/about/office-front.png"
                alt={t("imageAlt")}
                fill
                sizes="(min-width: 540px) 491px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-[20.458px] border-[0.852px] border-[#d5d7da]"
              />
            </div>
            <figcaption className="text-base leading-[25.573px]">
              {t("imageCaption")}
            </figcaption>
          </figure>
        </div>

        {/* Our heritage + timeline */}
        <div className="flex flex-col gap-10 xl:flex-row xl:items-center xl:gap-[40px]">
          <div className="flex flex-col gap-6 xl:w-[403px] xl:shrink-0">
            <p className="text-xs leading-[14px] font-medium text-white/70">
              {t("heritage.eyebrow")}
            </p>
            <div className="flex flex-col gap-[14px]">
              <h3 className="text-[30px] leading-[38px] font-medium">
                {t("heritage.heading")}
              </h3>
              <p className="text-base leading-5">{t("heritage.body")}</p>
            </div>
          </div>

          {/* The ::before is the line running through the dots. */}
          <ol className="relative grid min-w-0 flex-1 gap-6 sm:grid-cols-3 sm:before:absolute sm:before:top-[4.5px] xl:w-[797px] xl:flex-none xl:grid-cols-[repeat(3,246.333px)] sm:before:right-0 sm:before:left-2.5 sm:before:h-px sm:before:bg-[#30445a]">
            {TIMELINE.map((item) => (
              <li key={item} className="relative flex flex-col gap-4">
                <Image
                  src="/images/about/timeline-dot.svg"
                  alt=""
                  width={12}
                  height={12}
                  className="size-3"
                />
                <div className="flex flex-col gap-1 py-4">
                  <p className="text-[30px] leading-[38px] font-medium">
                    {t(`timeline.${item}.date`)}
                  </p>
                  <p className="text-base leading-5 font-medium">
                    {t(`timeline.${item}.name`)}
                  </p>
                  {item === "aOne" ? (
                    <a
                      href={`#${SECTION_IDS.news}`}
                      className="self-start text-base leading-5 text-white/70 underline underline-offset-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {t(`timeline.${item}.detail`)}
                    </a>
                  ) : (
                    <p className="text-base leading-5 text-white/70">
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
