"use client";

import Image from "next/image";
import type { ReactNode } from "react";

import { PhotoReveal } from "@/app/components/motion/PhotoReveal";
import { MAPS_HREF, PHONE_DISPLAY, PHONE_HREF, REQUEST_QUOTE_HREF, SECTION_IDS } from "@/app/layouts/navLinks";
import { useContactText } from "./useContactText";

// Figma's "glass" fills are #171717 added (plus-lighter) to what is under
// them: on the white button that is white, on the navy #101f32 section it is
// the flat colour #273649. Figma blends the glass edge (inner shadows) the
// same way, so a browser would draw it far too bright; these flat edges are
// what the blend gives, as for the office block's glass button.
const GLASS_EDGE_NAVY =
    "shadow-[0_0_2px_0_#0000001a,0_1px_8px_0_#0000001a,inset_0_-1px_0_#33445b,inset_0_0_0_1px_#2f3f55,inset_0_0_6px_1px_#2b3a50]";
const GLASS_EDGE_WHITE =
    "shadow-[0_0_2px_0_#0000001a,0_1px_8px_0_#0000001a,inset_0_0_0_1px_#e3e3e3,inset_0_-1px_0_#d6d6d6]";

// "07 Contact us" (Figma 37498:13135), the last section before the footer.
// From 1280px: the heading row (number and title in 704px, the intro beside
// it), then the 587px contact column next to the map (629×454, 5px white
// frame), 24px apart. Below 1280px everything stacks, with the sizes of the
// Figma phone page (37053:14498): rows without padding, 36px buttons and a
// 361×480 map on phones.
export function ContactUsSection() {
    const { t, language } = useContactText();

    return (
        <section
            id={SECTION_IDS.contact}
            lang={language}
            aria-labelledby="contact-us-heading"
            className="bg-[#101f32] px-4 py-16 font-[family-name:var(--font-inter)] text-white xl:px-[100px] xl:pt-16 xl:pb-24"
        >
            <div className="mx-auto flex max-w-[1240px] flex-col gap-10">
                <div data-reveal-group="" className="flex flex-col gap-3 xl:flex-row xl:items-center xl:gap-10">
                    <div
                        data-reveal-heading=""
                        className="flex items-center gap-6 font-medium xl:w-[704px] xl:shrink-0 xl:gap-10"
                    >
                        <span className="text-5xl leading-[60px] tracking-[-0.96px] xl:w-[72px] xl:shrink-0 xl:text-6xl xl:leading-[72px] xl:tracking-[-1.2px]">
                            07
                        </span>
                        <h2
                            id="contact-us-heading"
                            className="text-2xl leading-8 xl:text-5xl xl:leading-[60px] xl:tracking-[-0.96px]"
                        >
                            {t("contactUs.title")}
                        </h2>
                    </div>
                    <p data-reveal-item="" className="text-base leading-5 text-white/70 xl:flex-1 xl:text-xl xl:leading-[30px]">
                        {t("heading.intro")}
                    </p>
                </div>

                <div className="flex flex-col gap-10 xl:flex-row xl:gap-6">
                    <div className="flex flex-col gap-6 xl:w-[587px] xl:shrink-0">
                        <p data-reveal="" className="text-xs leading-[14px] uppercase xl:px-4 xl:text-sm xl:leading-4">
                            {t("contactUs.getInTouch")}
                        </p>

                        <ul data-reveal-group="" className="flex flex-col gap-4 xl:gap-0">
                            <ContactRow icon="/images/contact-us/phone-call.svg" title={t("contactUs.preferToTalk")}>
                                {PHONE_DISPLAY}
                            </ContactRow>
                            <ContactRow icon="/images/office/location-pin.svg" title={t("contactUs.address")}>
                                {t("contactUs.addressValue")}
                                <a
                                    href={MAPS_HREF}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-2.5 flex h-9 w-fit items-center gap-2 text-base leading-5 text-white"
                                >
                                    <span className="link-underline">{t("contactUs.openInMaps")}</span>
                                    <Image src="/images/contact-us/external-link.svg" alt="" width={20} height={20} className="size-5" />
                                </a>
                            </ContactRow>
                            <ContactRow icon="/images/footer/envelope.svg" title={t("contactUs.email")}>
                                {t("contactUs.emailValue")}
                            </ContactRow>
                        </ul>

                        <div data-reveal="" className="flex flex-col gap-2 sm:flex-row sm:gap-4">
                            <a
                                href={REQUEST_QUOTE_HREF}
                                className="group lift flex h-9 items-center xl:h-[52px] justify-center gap-2 rounded-[2px] bg-white px-[14px] py-2 text-sm leading-4 font-medium whitespace-nowrap text-[#2565b3]"
                            >
                                <span className="[text-shadow:0px_0.5px_4px_#0000001f]">{t("contactUs.requestQuote")}</span>
                                <Image
                                    src="/images/contact-us/arrow-right-blue.svg"
                                    alt=""
                                    width={20}
                                    height={20}
                                    className="arrow-nudge size-5"
                                />
                            </a>
                            <a
                                href={PHONE_HREF}
                                className={`lift flex h-9 items-center xl:h-[52px] justify-center gap-2 rounded-[2px] bg-[#273649] px-[14px] py-2 text-sm leading-4 font-medium whitespace-nowrap transition-colors hover:bg-[#30415a] ${GLASS_EDGE_NAVY}`}
                            >
                                <Image src="/images/navbar/phone.svg" alt="" width={20} height={20} className="size-5" />
                                {t("contactUs.call", { phone: PHONE_DISPLAY })}
                            </a>
                        </div>
                    </div>

                    {/* The map: a picture of the area around the office, with a
                        button that opens the address in Google Maps. */}
                    <div className="relative aspect-[361/480] w-full overflow-hidden rounded-lg border-[5px] sm:aspect-[629/454] xl:rounded-2xl border-white shadow-[0px_18px_25px_0px_#0000002e] xl:aspect-auto xl:min-h-[454px] xl:flex-1"
                    >
                        <PhotoReveal plate="#101f32" delay={0.15}>
                            <Image
                                src="/images/contact-us/map.png"
                                alt={t("contactUs.mapAlt")}
                                fill
                                sizes="(min-width: 1280px) 629px, 100vw"
                                className="object-cover"
                            />
                        </PhotoReveal>
                        <a
                            href={MAPS_HREF}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`lift absolute bottom-4 left-4 flex items-center gap-2 rounded-[4px] bg-white px-[14px] py-2 text-xs leading-[14px] font-medium whitespace-nowrap text-[#2565b3] sm:px-[21px] sm:py-3.5 sm:text-lg sm:leading-6 ${GLASS_EDGE_WHITE}`}
                        >
                            <Image src="/images/contact-us/google-maps.svg" alt="" width={20} height={24} className="h-5 w-[17px] sm:h-6 sm:w-5" />
                            <span className="[text-shadow:0px_0.5px_4px_#0000001f]">{t("contactUs.openInMaps")}</span>
                            <Image src="/images/contact-us/external-link-blue.svg" alt="" width={20} height={20} className="size-5" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

// One contact detail: icon, title and value (70% white), as Figma's
// "common/banner": 16/20 with no padding on phones, 18px with 16px padding
// all round from 1280px.
const ContactRow = ({ icon, title, children }: { icon: string; title: string; children: ReactNode }) => (
    <li data-reveal-item="" className="flex gap-4 xl:p-4">
        <Image src={icon} alt="" width={24} height={24} className="size-6 shrink-0" />
        <div className="flex min-w-0 flex-1 flex-col gap-3">
            <p className="text-base leading-5 font-medium xl:text-lg xl:leading-6">{title}</p>
            <div className="text-base leading-5 text-white/70 xl:text-lg xl:leading-[22px]">{children}</div>
        </div>
    </li>
);
