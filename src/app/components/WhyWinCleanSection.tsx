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

const REASONS = [
  { key: "experience", icon: "/images/why-win-clean/shield-check.svg" },
  { key: "allInOne", icon: "/images/why-win-clean/box-check.svg" },
  { key: "quality", icon: "/images/why-win-clean/check-circle.svg" },
  { key: "listen", icon: "/images/why-win-clean/clipboard-check.svg" },
] as const;

// titleWeight follows the Figma: "Proposal" is the only step title set in
// Regular, the others are Medium.
const STEPS = [
  { key: "quote", number: "01", titleWeight: "font-medium" },
  { key: "visit", number: "02", titleWeight: "font-medium" },
  { key: "proposal", number: "03", titleWeight: "font-normal" },
  { key: "start", number: "04", titleWeight: "font-medium" },
] as const;

type ReasonItemProps = { icon: string; title: string; description: string };

// One reason: 24px icon, then a 16px title and description. Items after the
// first have a thin blue divider: Figma's 0.5px #1a5192 line, drawn as 1px at
// 50% so it looks the same on every screen (Chrome rounds 0.5px up to a full,
// brighter 1px). The Figma export also lists shadows on these items, but they
// are not visible in the design, so they are left out.
const ReasonItem = ({ icon, title, description }: ReasonItemProps) => (
  <li className="flex items-start gap-4 py-6 not-first:border-t not-first:border-[#1a5192]/50">
    <Image src={icon} alt="" width={24} height={24} className="shrink-0" />
    <div className="flex min-w-0 flex-1 flex-col gap-3 text-base leading-5">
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

// One "How we work" step: numbered 39px circle, then title and description.
const StepItem = ({ number, title, description, titleWeight }: StepItemProps) => (
  <li className="relative flex min-w-0 flex-col gap-4">
    <span
      className={`${NUMBER_FONT} flex size-[39px] shrink-0 items-center justify-center rounded-full bg-[#1a5192] text-base leading-5 font-medium`}
    >
      {number}
    </span>
    <div className="flex flex-col gap-3 text-base leading-5">
      <h4 className={titleWeight}>{title}</h4>
      <p className="text-white/70">{description}</p>
    </div>
  </li>
);

// Sizes are fixed Figma pixels and never scale: 1240px content (649px list +
// 40px gap + 551px photo), 292px steps, Figma font sizes at every width. The
// side padding, not the content, shrinks between 1440px and 1280px. Below
// 1280px the photo drops under the list and the steps wrap.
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
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[56px] px-5 py-[96px] xl:px-[clamp(20px,calc((100%-1240px)/2),100px)]">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-[40px]">
          <h2
            id="why-win-clean-title"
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
          <p className="min-w-0 flex-1 text-[20px] leading-8 text-white/70">
            {t("intro")}
          </p>
        </div>

        {/* Reasons list + photo. The photo stretches to the list's height. */}
        <div className="flex flex-col gap-[40px] xl:w-[1240px] xl:flex-row xl:items-stretch">
          <ul className="flex w-full max-w-[649px] flex-col xl:w-[649px] xl:shrink-0">
            {REASONS.map((reason) => (
              <ReasonItem
                key={reason.key}
                icon={reason.icon}
                title={t(`reasons.${reason.key}.title`)}
                description={t(`reasons.${reason.key}.description`)}
              />
            ))}
          </ul>
          <div className="relative h-[402px] w-full max-w-[551px] overflow-hidden rounded-2xl xl:h-auto xl:w-[551px] xl:shrink-0">
            <Image
              src="/images/why-win-clean/independence-monument.png"
              alt={t("imageAlt")}
              fill
              sizes="551px"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-black/30" />
          </div>
        </div>

        {/* How we work */}
        <div className="flex flex-col gap-6 xl:w-[1240px]">
          <p className="text-xs leading-[14px] font-medium">
            {t("howWeWork.eyebrow")}
          </p>
          {/* The ::before is the 1px line behind the numbered circles. */}
          <ol className="relative grid grid-cols-[repeat(auto-fill,292px)] gap-[24px] xl:h-[127px] xl:grid-cols-[repeat(4,292px)] xl:before:absolute xl:before:top-[21px] xl:before:left-0 xl:before:h-px xl:before:w-[1240px] xl:before:bg-[#d5d7da]">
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
