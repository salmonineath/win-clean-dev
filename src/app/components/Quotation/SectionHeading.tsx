"use client";

import { useContactText } from "./useContactText";

const SectionHeading = () => {
    const { t, language } = useContactText();

    return (
        <div
            data-reveal-group=""
            lang={language}
            className="flex flex-col gap-3 text-white xl:flex-row xl:items-start xl:justify-between xl:gap-6"
        >
            {/* Heading reveal: the number and title rise through this row's
                bottom edge (data-reveal-heading, src/app/motion.css). */}
            <div data-reveal-heading="" className="flex items-center gap-6 xl:items-start xl:gap-[41px]">
                <span className="text-5xl leading-[60px] tracking-[-0.96px] xl:tracking-normal xl:text-6xl xl:leading-[72px]">06</span>
                <h2
                    id="contact-heading"
                    className="text-2xl leading-8 whitespace-nowrap xl:mt-[6.5px] xl:text-5xl xl:leading-[56px]"
                >
                    {t("heading.title")}
                </h2>
            </div>
            <p
                data-reveal-item=""
                className="text-base leading-5 text-white/70 xl:mt-[5px] xl:w-[486px] xl:shrink-0 xl:text-xl xl:leading-[30px]">
                {t("heading.intro")}
            </p>
        </div>
    );
};

export default SectionHeading;
