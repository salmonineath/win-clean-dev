"use client";

import Image, { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";

import { REQUEST_QUOTE_HREF, SERVICES_HREF } from "@/app/layouts/navLinks";
import { DEFAULT_LANGUAGE, isSupportedLanguage, type Language } from "@/i18n/config";

// The visible photo strip on phones: the 232.216px of photo under the navbar
// in the Figma mobile frame, plus the navbar itself (the photo runs behind it).
const MOBILE_PHOTO_H = "h-[calc(var(--header-h)+232.216px)]";

const BUTTON_BASE =
  "relative flex w-full items-center justify-center gap-[calc(8*var(--u))] overflow-hidden rounded-[2px] px-[calc(21*var(--u))] py-[calc(14*var(--u))] text-[length:calc(18*var(--u))] leading-[calc(24*var(--u))] font-medium whitespace-nowrap shadow-[0px_0px_2px_0px_#0000001a,0px_1px_8px_0px_#0000001a] lift sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

// Place in the entrance sequence (see .hero-rise in src/app/motion.css).
const rise = (index: number) => ({ "--i": index }) as CSSProperties;

export const HeroSection = () => {
  const { t, i18n } = useTranslation("hero");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  // One <picture>: phones get the portrait crop from the Figma mobile frame,
  // 640px and up the landscape photo, so each device downloads only one.
  const common = { alt: t("imageAlt"), sizes: "100vw" };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: "/images/hero/lobby.png", width: 1731, height: 909 });
  const {
    props: { srcSet: mobileSrcSet, ...imgProps },
  } = getImageProps({
    ...common,
    src: "/images/hero/lobby-mobile.png",
    width: 852,
    height: 1846,
    fetchPriority: "high",
  });
  const photo = imgProps;

  return (
    // The negative margin pulls the photo up behind the sticky navbar, as in the
    // design. On desktop it is 810px tall, as in the Figma frame (taller only
    // when the content needs it); phones keep a full-screen hero.
    <section
      lang={language}
      aria-labelledby="hero-title"
      // overflow-hidden keeps the photo's zoom and parallax inside the section.
      className="relative isolate -mt-[var(--header-h)] flex min-h-svh flex-col overflow-hidden font-[family-name:var(--font-inter)] lg:min-h-[810px]"
    >
      {/* Phones: a photo strip at the top (object position matches the Figma
          crop), darkened 40%, and 50% behind the navbar. 640px and up: the
          photo fills the whole section, as before. */}
      {/* Entrance (hero-settle, hero-rise in src/app/motion.css): CSS
          animations, so they start with the first paint instead of waiting
          for the page's scripts, and nothing is hidden if scripts never run.
          The photo is never faded; it only settles from a slight zoom.
          data-parallax: on desktop it scrolls a little slower than the page
          (MotionRuntime); the section clips it. */}
      <picture>
        <source media="(min-width: 640px)" srcSet={desktopSrcSet} />
        <img
          {...photo}
          srcSet={mobileSrcSet}
          alt={photo.alt}
          data-parallax=""
          className={`hero-settle absolute inset-x-0 top-0 -z-10 w-full object-cover object-[50%_56%] ${MOBILE_PHOTO_H} sm:h-full sm:object-center`}
        />
      </picture>
      <div aria-hidden className={`absolute inset-x-0 top-0 -z-10 bg-black/40 sm:hidden ${MOBILE_PHOTO_H}`}>
        <div className="h-[var(--header-h)] bg-black/[0.1667]" />
      </div>

      {/* The panel is centred in the space below the header: 140px above and below
          it in the Figma frame, about 28% from the top. At 1440px it sits 100px
          from the left and is 658px wide (the content is at most 1440px wide and
          centred on wider screens). */}
      {/* Phones (Figma mobile frame): the blue panel fills the screen under the
          photo strip, 16px side padding, content centred with at least 32px
          above and below. */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col pt-[calc(var(--header-h)+232.216px)] sm:justify-center sm:px-6 sm:pt-[calc(var(--header-h)+48px)] sm:pb-12 lg:px-[calc(100*var(--u))] lg:pt-[calc(var(--header-h)+calc(48*var(--u)))] lg:pb-[calc(48*var(--u))]">
        <div className="flex w-full flex-1 flex-col justify-center bg-[#1a5192] px-4 py-8 sm:w-fit sm:max-w-full sm:flex-none sm:px-[calc(64*var(--u))] sm:py-[calc(56*var(--u))]">
          {/* Entrance: eyebrow, title, subtitle and buttons rise in one after
              another when the page opens (--i is each one's place in line). */}
          <div className="flex w-full flex-col gap-8 sm:w-[calc(530*var(--u))] sm:gap-[calc(32*var(--u))]">
            <p
              style={rise(0)}
              className="hero-rise text-xs leading-[14px] text-white sm:text-[length:calc(16*var(--u))] sm:leading-[calc(20*var(--u))]">
              {t("eyebrow")}
            </p>

            <div className="flex flex-col gap-3.5 sm:gap-[calc(14*var(--u))]">
              <h1
                style={rise(1)}
                id="hero-title"
                // max-w-[11em] keeps the Figma line break ("…kept to / the highest
                // standard") even when the panel is wider than 658px.
                className="hero-rise max-w-[11em] text-4xl leading-[44px] font-medium tracking-[-0.02em] text-white sm:text-[length:calc(48*var(--u))] sm:leading-[1.25]"
              >
                {t("title")}
              </h1>
              <p
                style={rise(2)}
                className="hero-rise text-base leading-5 text-white/70 sm:text-[length:calc(20*var(--u))] sm:leading-[1.5]">
                {t("subtitle")} <FrenchFlag />
              </p>
            </div>

            <div
              style={rise(3)}
              className="hero-rise flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-[calc(24*var(--u))]">
              <Link
                href={REQUEST_QUOTE_HREF}
                // Never narrower than the English (Figma) button, so a shorter
                // translation doesn't move the button next to it.
                className={`${BUTTON_BASE} group bg-white text-[#2565b3] sm:min-w-[calc(210*var(--u))] [text-shadow:0px_0.5px_4px_#0000001f] hover:bg-[#eef4fb]`}
              >
                {t("requestQuote")}
                <Image
                  src="/images/hero/arrow-right.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="arrow-nudge size-[calc(20*var(--u))]"
                />
              </Link>

              <Link href={SERVICES_HREF} className={`${BUTTON_BASE} group text-white sm:min-w-[calc(151*var(--u))]`}>
                {/* Figma's glass fill is #171717 added (plus-lighter) to the blue
                    panel. The panel is a flat #1a5192, so the result is the
                    flat colour #3168a9 (#4077b8 for the #262626 hover). It is
                    set directly because a blend breaks while the buttons
                    animate. */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[#3168a9] transition-colors group-hover:bg-[#4077b8]"
                />
                <span className="relative">{t("ourServices")}</span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/15 ring-inset"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Drawn instead of the 🇫🇷 emoji, which shows as the letters "FR" on Windows
// and many Linux systems.
const FrenchFlag = () => (
  <svg
    aria-hidden
    viewBox="0 0 3 2"
    className="ml-0.5 inline-block h-[0.7em] w-auto rounded-[1px] align-baseline"
  >
    <rect width="1" height="2" fill="#002654" />
    <rect x="1" width="1" height="2" fill="#ffffff" />
    <rect x="2" width="1" height="2" fill="#ce1126" />
  </svg>
);
