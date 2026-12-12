import type { ComponentType } from "react";
import {
    ArrowRightIcon,
    EyeIcon,
    ExternalLinkIcon,
    MailIcon,
    MarkerPinIcon,
    PhoneCallIcon,
    RepeatIcon,
} from "./icons";
import { REQUEST_QUOTE_HREF } from "@/app/layouts/navLinks";

const PHONE_DISPLAY = "012 217 312";
const PHONE_HREF = "tel:012217312";
const ADDRESS =
    "No. 90G, Street 154, Village 10, Sangkat Boeung Raing, Khan Daun Penh, Phnom Penh";
const MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

type InfoItem = {
    icon: ComponentType<{ className?: string }>;
    title: string;
    description: string;
    link?: { label: string; href: string };
};

const INFO_ITEMS: InfoItem[] = [
    { icon: PhoneCallIcon, title: "Prefer to talk?", description: PHONE_DISPLAY },
    {
        icon: MarkerPinIcon,
        title: "Address",
        description: ADDRESS,
        link: { label: "Open in Google Maps", href: MAPS_HREF },
    },
    { icon: MailIcon, title: "Email", description: "To be confirmed" },
    {
        icon: EyeIcon,
        title: "Site visit",
        description: "A site visit by our technical sales team.",
    },
    {
        icon: RepeatIcon,
        title: "Contract type",
        description: "Recurring contracts, and one-time jobs when needed.",
    },
];

const OfficeInformation = () => {
    return (
        // Desktop: the text column starts level with the photo (24px down), as designed.
        <div className="flex flex-col gap-12 xl:flex-row xl:items-start xl:justify-between">
            <div className="px-4 xl:px-0 xl:pt-[23px]">
                <p className="px-4 text-[11px] leading-4 font-semibold tracking-[0.04em] text-white uppercase">
                    What to expect
                </p>

                <ul className="mt-[22px] flex flex-col gap-6 px-4 xl:mt-[37px] xl:gap-[30px]">
                    {INFO_ITEMS.map(({ icon: Icon, title, description, link }) => (
                        <li key={title} className="flex gap-4">
                            <Icon className="mt-px size-6 shrink-0 text-white xl:mt-0.5" />
                            <div className="max-w-[480px] text-xl leading-[30px] xl:max-w-[640px] xl:text-lg">
                                <p className="font-medium text-white xl:leading-7">{title}</p>
                                <p className="text-white/70 xl:mt-[11px] xl:leading-[22px]">{description}</p>
                                {link && (
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-4 mb-[6px] flex w-fit items-center gap-[9px] text-lg leading-6 text-white xl:gap-3 xl:text-base"
                                    >
                                        <span className="underline decoration-[1.2px] underline-offset-4 xl:no-underline">
                                            {link.label}
                                        </span>
                                        <ExternalLinkIcon className="size-5 opacity-80" />
                                    </a>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="mt-6 flex flex-col gap-2 xl:mt-10 xl:flex-row xl:flex-wrap xl:gap-4">
                    <a
                        href={REQUEST_QUOTE_HREF}
                        className="flex h-9 w-full items-center justify-center gap-2.5 rounded-[2px] bg-white px-[14px] text-sm text-[#2565B3] xl:h-[52px] xl:w-[166px] xl:justify-start"
                    >
                        <span className="[text-shadow:0_0.5px_4px_rgba(0,0,0,0.12)]">
                            Request a quote
                        </span>
                        <ArrowRightIcon className="size-5" />
                    </a>
                    {/* Glass button: the design's #171717 "plus-lighter" fill over the #1A5192 section = #3168A9 */}
                    <a
                        href={PHONE_HREF}
                        className="flex h-9 w-full items-center justify-center gap-2 rounded-[2px] bg-[#3168A9] xl:h-[52px] xl:w-[165px] xl:justify-start px-[14px] text-sm text-white shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1),inset_0_-1px_0_#3A7EBE,inset_0_0_0_1px_#3376B4,inset_0_0_6px_1px_#2B62A3] backdrop-blur-[6px]"
                    >
                        <PhoneCallIcon className="size-5" />
                        <span>Call {PHONE_DISPLAY}</span>
                    </a>
                </div>
            </div>

            <div className="relative h-[689px] w-full overflow-hidden rounded-2xl xl:h-[728px] xl:w-[485px] xl:shrink-0">
                {/* Muted + playsInline so it autoplays on phones; the photo shows until the video loads. */}
                <video
                    src="/images/office-video.mp4"
                    poster="/images/office-front.png"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Win Clean Property Management office entrance"
                    className="absolute inset-0 size-full object-cover"
                />
                <div className="pointer-events-none absolute inset-4 border-2 border-[#D5D7DA]" />
            </div>
        </div>
    );
};

export default OfficeInformation;
