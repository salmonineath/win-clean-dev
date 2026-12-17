"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";

import { PhotoReveal } from "@/app/components/motion/PhotoReveal";

import { SECTION_IDS } from "@/app/layouts/navLinks";
import { NEWS_ARTICLE_URL, NEWS_PAGE_PATH } from "@/lib/site";
import {
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
  type Language,
} from "@/i18n/config";

// Numbers stay in Inter in the Khmer design too (see globals.css).
const NUMBER_FONT = "font-[family-name:var(--font-inter)]";

// The Fresh News article (in Khmer), opened in a new tab by "Read the article".
// Set to null to show that line as plain text instead.
const ARTICLE_URL: string | null = NEWS_ARTICLE_URL;

const PHOTOS = [
  { key: "ribbon", src: "/images/latest-news/ribbon-cutting.png" },
  { key: "guests", src: "/images/latest-news/guests.png" },
] as const;

const FACTS = ["building", "scope"] as const;

const ARROW_BUTTON =
  "flex size-[62px] shrink-0 items-center justify-center rounded-[2px] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white";

// The photo with its controls: prev / next arrows and one thumbnail per photo
// (77 x 62, the shown one has a white border, the others a 30% dark overlay).
// Phones (Figma mobile page): a 374px tall photo with the controls centred
// under it. From 640px the controls sit on the photo's bottom-left corner.
const PhotoGallery = () => {
  const { t } = useTranslation("latestNews");
  const [current, setCurrent] = useState(0);

  const step = (direction: -1 | 1) =>
    setCurrent((index) => (index + direction + PHOTOS.length) % PHOTOS.length);

  const photo = PHOTOS[current];

  return (
    <div className="relative flex flex-col gap-4 sm:block">
      <div className="group relative h-[374px] w-full overflow-hidden rounded-2xl sm:aspect-[580/396] sm:h-auto xl:aspect-auto xl:h-[396px]">
        <PhotoReveal plate="#0c1828">
          <Image
            src={photo.src}
            alt={t(`photos.${photo.key}`)}
            fill
            sizes="(min-width: 1280px) 580px, 100vw"
            className="photo-zoom object-cover"
          />
        </PhotoReveal>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(149.1deg,rgba(24,29,39,0.3)_12.375%,rgba(102,102,102,0.3)_76.648%)]"
        />
      </div>

      {/* The controls appear once the photo has been unveiled. */}
      <div
        data-reveal=""
        style={{ "--delay": "0.6s" } as CSSProperties}
        className="flex justify-center sm:absolute sm:bottom-[17.444px] sm:left-[19px]"
      >
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label={t("previousPhoto")}
          className={ARROW_BUTTON}
        >
          <Image
            src="/images/latest-news/chevron-left.svg"
            alt=""
            width={20}
            height={20}
          />
        </button>

        <div className="flex w-[158.278px] gap-[4.278px]">
          {PHOTOS.map((thumb, index) => {
            const active = index === current;
            return (
              <button
                key={thumb.key}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={t("showPhoto", { number: index + 1 })}
                aria-pressed={active}
                className="relative min-w-0 flex-1 overflow-hidden rounded-[4.278px] focus-visible:outline-2 focus-visible:outline-white"
              >
                <Image
                  src={thumb.src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
                {/* Drawn on top so both thumbnails keep the same width. */}
                <span
                  aria-hidden
                  className={`absolute inset-0 rounded-[inherit] ${
                    active ? "border-2 border-white" : "bg-black/30"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label={t("nextPhoto")}
          className={ARROW_BUTTON}
        >
          <Image
            src="/images/latest-news/chevron-right.svg"
            alt=""
            width={20}
            height={20}
          />
        </button>
      </div>
    </div>
  );
};

// Sizes are fixed Figma pixels and never scale: 1200px content, two 580px
// columns with a 40px gap, a 580 x 396 photo. The side padding, not the
// content, shrinks below 1440px. Below 1280px the photo drops under the text.
// Below 640px the Figma mobile page applies (16px sides, 64px top and bottom,
// 24px gaps, smaller type, controls under the photo).
export const LatestNewsSection = () => {
  const { t, i18n } = useTranslation("latestNews");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  const readMore = (
    <>
      <span className="min-w-0 flex-1 text-base leading-5 font-medium sm:text-[18px] sm:leading-7 sm:font-semibold">
        {t("article.readMore")}
      </span>
      <Image
        src="/images/latest-news/arrow-up-right.svg"
        alt=""
        width={24}
        height={24}
        // Hover (when it is a link): the arrow slides up and right.
        className="shrink-0 transition-transform duration-300 ease-out sm:mt-0.5 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
      />
    </>
  );

  return (
    <section
      id={SECTION_IDS.news}
      lang={language}
      aria-labelledby="latest-news-title"
      className="bg-[#0c1828] font-[family-name:var(--font-inter)] text-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-16 sm:gap-[56px] sm:px-5 sm:pt-[68.444px] sm:pb-[96px] xl:px-[clamp(20px,calc((100%-1200px)/2),120px)]">
        <div
          data-reveal-group=""
          className="flex flex-col gap-[40px] sm:gap-4 xl:flex-row xl:items-center xl:gap-[40px]"
        >
          <h2
            data-reveal-heading=""
            id="latest-news-title"
            className="flex min-w-0 items-center gap-[40px] font-medium xl:w-[704px] xl:shrink-0"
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
          <p data-reveal-item="" className="min-w-0 flex-1 text-base leading-5 text-white/70">
            {t("subtitle")}
          </p>
        </div>

        <blockquote
          data-reveal-group=""
          style={{ "--stagger": "150ms" } as CSSProperties}
          className="flex flex-col"
        >
          <p data-reveal-item="" className="text-xl leading-[30px] font-medium sm:text-[24px] sm:leading-8">
            {t("quote")}
          </p>
          <footer
            data-reveal-item=""
            className="lead-line text-sm leading-4 text-white/70 sm:text-base sm:leading-6"
          >
            {t("quoteSource")}
          </footer>
        </blockquote>

        <article className="flex flex-col gap-6 sm:gap-[40px] xl:h-[428px] xl:flex-row">
          {/* Text column */}
          <div
            data-reveal-group=""
            className="flex min-w-0 flex-col gap-2 xl:w-[580px] xl:shrink-0"
          >
            <p
              data-reveal-item=""
              className="flex flex-wrap items-center gap-2 text-sm leading-5 font-semibold text-[#2565b3]">
              <time dateTime="2026-11-11" className="whitespace-nowrap">
                {t("article.date")}
              </time>
              <span
                aria-hidden
                className="flex h-[11px] w-0 items-center justify-center"
              >
                <Image
                  src="/images/latest-news/divider.svg"
                  alt=""
                  width={11}
                  height={1}
                  className="max-w-none rotate-90"
                />
              </span>
              <span className="whitespace-nowrap">{t("article.location")}</span>
            </p>

            <div className="flex flex-col gap-4">
              {/* The title opens the article's own page (/news/..., /fr/news/...). */}
              <h3 data-reveal-item="" className="text-[24px] leading-8 font-medium xl:w-[592px]">
                <Link
                  href={(language === DEFAULT_LANGUAGE ? "" : `/${language}`) + NEWS_PAGE_PATH}
                  className="rounded-[2px] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {t("article.title")}
                </Link>
              </h3>
              <p
                data-reveal-item=""
                className="text-sm leading-4 text-white/70 sm:text-base sm:leading-6 xl:w-[592px]"
              >
                {t("article.body")}
              </p>

              <dl data-reveal-item="" className="flex flex-col">
                {FACTS.map((fact) => (
                  <div
                    key={fact}
                    className="flex min-h-[44px] items-start border-t border-[#30445a] sm:items-center xl:h-[44px]"
                  >
                    <dt className="w-[99px] shrink-0 px-1 py-2.5 text-[18px] leading-[22px] text-white/70">
                      {t(`article.facts.${fact}.label`)}
                    </dt>
                    <dd className="min-w-0 flex-1 self-center px-1 py-2.5 text-sm leading-4">
                      {t(`article.facts.${fact}.value`)}
                    </dd>
                  </div>
                ))}
              </dl>

              {ARTICLE_URL ? (
                <a
                  data-reveal-item=""
                  href={ARTICLE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-[2px] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {readMore}
                </a>
              ) : (
                <p data-reveal-item="" className="flex items-start gap-4">
                  {readMore}
                </p>
              )}
            </div>
          </div>

          {/* Photo column */}
          <figure className="flex min-w-0 flex-col gap-4 xl:w-[580px] xl:shrink-0">
            <PhotoGallery />
            <figcaption
              data-reveal=""
              className="lead-line text-xs leading-[14px] text-white/70 sm:text-sm sm:leading-4"
            >
              {t("caption")}
            </figcaption>
          </figure>
        </article>
      </div>
    </section>
  );
};
