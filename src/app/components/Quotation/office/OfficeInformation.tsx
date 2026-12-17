"use client";

import Image from "next/image";

import OfficeVideo from "./OfficeVideo";
import { useContactText } from "../useContactText";

// "Our office" block (Figma 37219:25948), under the quotation form.
// From 1280px: the text column (eyebrow, 48px heading, 20px subtitle and three
// 694px rows with a blue top rule) sits beside the 453px office photo, 40px
// apart; the photo is as tall as the text column (534px). Each row is 90px
// as in Figma: 16px above the content and 7px below (Figma clips the
// 16px bottom padding); a longer translation makes the row taller.
// Below 1280px the photo goes under the text, with the sizes of the Figma
// phone page (37053:14498): 20px heading, 16/20 text, 90px rows and a
// 361×522 photo on phones.
const OfficeInformation = () => {
    const { t, language } = useContactText();

    const infoItems = [
        { icon: "/images/office/eye.svg", title: t("office.siteVisit"), description: t("office.siteVisitValue") },
        { icon: "/images/office/repeat.svg", title: t("office.contractType"), description: t("office.contractTypeValue") },
        { icon: "/images/office/location-pin.svg", title: t("contactUs.address"), description: t("contactUs.addressValue") },
    ];

    return (
        <div lang={language} className="flex flex-col gap-10 xl:flex-row xl:items-stretch">
            <div className="flex min-w-0 flex-1 flex-col gap-6 xl:py-6">
                <p data-reveal="" className="lead-line text-sm leading-4 text-white">
                    {t("office.eyebrow")}
                </p>

                <div data-reveal="" className="flex max-w-[694px] flex-col gap-2 xl:gap-0">
                    <h3 className="text-xl leading-[30px] font-medium text-white xl:text-5xl xl:leading-[60px] xl:tracking-[-0.02em]">
                        {t("office.heading")}
                    </h3>
                    <p className="text-base leading-5 text-white/70 xl:text-xl xl:leading-[30px]">
                        {t("office.subtitle")}
                    </p>
                </div>

                <ul data-reveal-group="" className="flex flex-col gap-4">
                    {infoItems.map(({ icon, title, description }) => (
                        <li
                            key={icon}
                            data-reveal-item=""
                            className="flex min-h-[90px] max-w-[694px] gap-4 border-t border-[#2565B3] pt-4 xl:min-h-0 xl:pb-[7px]"
                        >
                            <Image src={icon} alt="" width={24} height={24} className="size-6 shrink-0" />
                            <div className="flex min-w-0 flex-1 flex-col gap-3">
                                <p className="text-base leading-5 font-medium text-white xl:text-2xl xl:leading-8">
                                    {title}
                                </p>
                                <p className="text-base leading-5 text-white/70 xl:text-lg xl:leading-[22px]">
                                    {description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* The photo of the office front (the video's poster), with the
                inset 2px frame. */}
            <div className="relative aspect-[361/522] w-full sm:aspect-[453/534] overflow-hidden rounded-2xl sm:w-[453px] xl:aspect-auto xl:shrink-0">
                <OfficeVideo
                    plate="#1a5192"
                    label={t("office.imageAlt")}
                    pauseLabel={t("office.pauseVideo")}
                    playLabel={t("office.playVideo")}
                />
                <div className="pointer-events-none absolute inset-4 border-2 border-[#D5D7DA]" />
            </div>
        </div>
    );
};

export default OfficeInformation;
