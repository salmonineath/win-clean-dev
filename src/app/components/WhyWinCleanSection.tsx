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

const REASONS = [
  { key: "experience", icon: "/images/why-win-clean/shield-check.svg" },
  { key: "allInOne", icon: "/images/why-win-clean/box-check.svg" },
  { key: "quality", icon: "/images/why-win-clean/check-circle.svg" },
  { key: "listen", icon: "/images/why-win-clean/clipboard-check.svg" },
] as const;

// titleWeight follows the Figma: on desktop "Proposal" is the only step title
// set in Regular, the others are Medium (all Medium on the mobile page).
const STEPS = [
  { key: "quote", number: "01", titleWeight: "font-medium" },
  { key: "visit", number: "02", titleWeight: "font-medium" },
  { key: "proposal", number: "03", titleWeight: "font-medium sm:font-normal" },
  { key: "start", number: "04", titleWeight: "font-medium" },
] as const;

type ReasonItemProps = { icon: string; title: string; description: string };

// One reason: 24px icon, then a 16px title and description. Items after the
// first have a thin blue divider: Figma's 0.5px #1a5192 line, drawn as 1px at
// 50% so it looks the same on every screen (Chrome rounds 0.5px up to a full,
// brighter 1px). The Figma export also lists shadows on these items, but they
// are not visible in the design, so they are left out. Phones (Figma mobile
// page): 14px text, and the first item has the divider too.
const ReasonItem = ({ icon, title, description }: ReasonItemProps) => (
  <li
    data-reveal-item=""
    className="flex items-start gap-4 border-t border-[#1a5192]/50 py-6 sm:first:border-t-0"
  >
    <Image src={icon} alt="" width={24} height={24} className="shrink-0" />
    <div className="flex min-w-0 flex-1 flex-col gap-3 text-sm leading-4 sm:text-base sm:leading-5">
      <h3 className="font-medium">{title}</h3>
      <p className="text-white/70">{description}</p>
    </div>
  </li>
);

type StepItemProps = {
  number: string;
  title: string;
  description: string;
  titleWeight: string;
};

// One "How we work" step: numbered 39px circle, then title and description
// (beside the circle on phones, below it from 640px).
const StepItem = ({ number, title, description, titleWeight }: StepItemProps) => (
  <li data-reveal-item="" className="relative flex min-w-0 gap-4 sm:flex-col">
    <span
      className={`${NUMBER_FONT} flex size-[39px] shrink-0 items-center justify-center rounded-full bg-[#1a5192] text-base leading-5 font-medium`}
    >
      {number}
    </span>
    <div className="flex min-w-0 flex-1 flex-col gap-2 sm:gap-3">
      <h4 className={`text-base leading-5 ${titleWeight}`}>{title}</h4>
      <p className="text-sm leading-4 text-white/70 sm:text-base sm:leading-5">
        {description}
      </p>
    </div>
  </li>
);

// Sizes are fixed Figma pixels and never scale: 1240px content (600px list +
// 40px gap + 600px team photo), 292px steps, Figma font sizes at every width. The
// side padding, not the content, shrinks between 1440px and 1280px. Below
// 1280px the photo drops under the list and the steps wrap. Below 640px the
// Figma mobile page applies: 16px sides, 64px top and bottom, 24px gaps, the
// team photo (whole, at its own shape) above the list and the steps in a vertical line.
export const WhyWinCleanSection = () => {
  const { t, i18n } = useTranslation("whyWinClean");

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;

  return (
    <section
      id={SECTION_IDS.whyWinClean}
      lang={language}
      aria-labelledby="why-win-clean-title"
      className="bg-[#101f32] font-[family-name:var(--font-inter)] text-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-16 sm:gap-[56px] sm:px-5 sm:py-[96px] xl:px-[clamp(20px,calc((100%-1240px)/2),100px)]">
        <div
          data-reveal-group=""
          className="flex flex-col gap-3 sm:gap-4 xl:flex-row xl:items-start xl:gap-[40px]"
        >
          <h2
            data-reveal-heading=""
            id="why-win-clean-title"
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

        {/* Reasons list + photo. */}
        <div className="flex flex-col gap-[40px] xl:w-[1240px] xl:flex-row xl:items-stretch">
          <ul
            data-reveal-group=""
            className="flex w-full max-w-[600px] flex-col xl:w-[600px] xl:shrink-0"
          >
            {REASONS.map((reason) => (
              <ReasonItem
                key={reason.key}
                icon={reason.icon}
                title={t(`reasons.${reason.key}.title`)}
                description={t(`reasons.${reason.key}.description`)}
              />
            ))}
          </ul>
          {/* The photo's own shape (1200×803) at every size, so it is never
              enlarged or cropped and the whole team shows; centred beside
              the list on desktop. */}
          <div className="relative order-first aspect-[1200/803] w-full max-w-[600px] overflow-hidden sm:order-none sm:rounded-2xl xl:w-[600px] xl:shrink-0 xl:self-center">
            <PhotoReveal plate="#101f32">
              <Image
                src="/images/why-win-clean/team-photo.png"
                alt={t("imageAlt")}
                fill
                sizes="(min-width: 640px) 600px, 100vw"
                className="object-cover"
              />
            </PhotoReveal>
            {/* Figma: a 10% black wash over the photo. */}
            <div aria-hidden className="absolute inset-0 bg-black/10" />
          </div>
        </div>

        {/* How we work */}
        <div className="flex flex-col gap-6 xl:w-[1240px]">
          <p data-reveal="" className="text-xs leading-[14px] font-medium">
            {t("howWeWork.eyebrow")}
          </p>
          {/* The ::before is the 1px line behind the numbered circles: down
              through their centres on phones, across from 1280px. It draws
              itself (data-reveal-draw scales it by --draw) while the steps
              appear. */}
          <ol
            data-reveal-draw=""
            data-reveal-group=""
            style={{ "--delay": "0.15s", "--stagger": "160ms" } as CSSProperties}
            className="relative flex w-[300px] max-w-full flex-col gap-6 before:absolute before:inset-y-0 before:left-[19px] before:w-px before:origin-top before:scale-y-(--draw) before:bg-[#d5d7da] sm:grid sm:w-auto sm:max-w-none sm:grid-cols-[repeat(auto-fill,292px)] sm:gap-[24px] sm:before:hidden xl:before:block xl:h-[127px] xl:grid-cols-[repeat(4,292px)] xl:before:absolute xl:before:top-[21px] xl:before:left-0 xl:before:h-px xl:before:w-[1240px] xl:before:origin-left xl:before:scale-x-(--draw) xl:before:scale-y-100 xl:before:bg-[#d5d7da]"
          >
            {STEPS.map((step) => (
              <StepItem
                key={step.key}
                number={step.number}
                title={t(`howWeWork.steps.${step.key}.title`)}
                description={t(`howWeWork.steps.${step.key}.description`)}
                titleWeight={step.titleWeight}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
