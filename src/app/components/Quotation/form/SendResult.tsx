"use client";

import type { ComponentType, ReactNode } from "react";
import { createPortal } from "react-dom";
import { PhoneCallIcon, RepeatIcon } from "../office/icons";
import type { QuotationData } from "./data";
import {
    AlertCircleIcon,
    ArrowLeftIcon,
    CheckCircleIcon,
    PlusIcon,
    PrinterIcon,
} from "./icons";
import { useContactText } from "../useContactText";
import ReviewStep from "./steps/ReviewStep";

export const PHONE_DISPLAY = "012 217 312";
const PHONE_HREF = "tel:012217312";

/** Focused when a result screen appears. Only one screen shows at a time. */
export const RESULT_HEADING_ID = "quote-result-heading";

const SECONDARY_BUTTON =
    "flex h-9 items-center justify-center gap-2 rounded-[2px] bg-white px-6 text-sm text-[#2565B3] shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1)] disabled:cursor-not-allowed disabled:opacity-50 xl:h-12 xl:w-[200px] xl:text-base";

/** Mobile: the same dark blue as the form's Next button. Desktop: a lighter blue. As designed. */
const CallButton = () => {
    const { t } = useContactText();
    return (
    <a
        href={PHONE_HREF}
        className="flex h-9 items-center justify-center gap-2 rounded-[2px] bg-linear-to-r from-[#2565B3] to-[#1A5192] px-6 text-sm text-white xl:h-12 xl:from-[#4A7AB5] xl:to-[#558ACC] xl:text-base shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1),inset_0_0_0_1px_rgba(255,255,255,0.12)] xl:flex-1"
    >
        <PhoneCallIcon className="size-5" />
        {t("result.call", { phone: PHONE_DISPLAY })}
    </a>
    );
};

type ResultLayoutProps = {
    role: "status" | "alert";
    icon: ComponentType<{ className?: string }>;
    iconClassName: string;
    title: string;
    description: string;
    actions: ReactNode;
};

const ResultLayout = ({ role, icon: Icon, iconClassName, title, description, actions }: ResultLayoutProps) => (
    <div role={role} className="print:hidden">
        {/* Mobile: icon above the text. Desktop: icon beside the text. */}
        <div className="flex flex-col gap-3.5 xl:flex-row xl:items-start xl:gap-6">
            <Icon className={`size-12 shrink-0 xl:size-10 ${iconClassName}`} />
            <div>
                <h3
                    id={RESULT_HEADING_ID}
                    tabIndex={-1}
                    className="text-[28px] leading-9 text-[#181D27] outline-none xl:text-2xl xl:leading-8"
                >
                    {title}
                </h3>
                <p className="mt-3 text-base leading-5 text-[#535862] xl:mt-2 xl:text-sm">{description}</p>
            </div>
        </div>
        {/* Mobile: full-width buttons, one under the other. Desktop: one row. */}
        <div className="mt-6 flex flex-col gap-2 xl:mt-7 xl:flex-row xl:gap-3.5">{actions}</div>
    </div>
);

/** Shown on paper only: what the visitor sent, via the browser's print dialog. */
const PrintSummary = ({ data }: { data: QuotationData }) => {
    const { t, language } = useContactText();
    const locale = { en: "en-GB", fr: "fr-FR", km: "km-KH" }[language];
    const date = new Date().toLocaleDateString(locale, { dateStyle: "long" });
    return createPortal(
        <div lang={language} className="print-area hidden bg-white p-8 text-[#181D27] print:block">
            <h1 className="text-2xl leading-8">{t("result.printTitle")}</h1>
            <p className="mt-2 mb-6 text-sm leading-5 text-[#535862]">
                {t("result.printText", { date, phone: PHONE_DISPLAY })}
            </p>
            <ReviewStep data={data} />
        </div>,
        document.body,
    );
};

type SuccessScreenProps = {
    data: QuotationData;
    onStartOver: () => void;
};

/** Replaces the form once the request is sent. */
export const SuccessScreen = ({ data, onStartOver }: SuccessScreenProps) => {
    const { t } = useContactText();
    return (
    <>
        <ResultLayout
            role="status"
            icon={CheckCircleIcon}
            iconClassName="text-[#17B26A]"
            title={t("result.successTitle")}
            description={t("result.successText")}
            actions={
                <>
                    <button type="button" onClick={onStartOver} className={SECONDARY_BUTTON}>
                        <PlusIcon className="size-5" />
                        {t("result.newRequest")}
                    </button>
                    <button type="button" onClick={() => window.print()} className={SECONDARY_BUTTON}>
                        <PrinterIcon className="size-5" />
                        {t("result.printSummary")}
                    </button>
                    <CallButton />
                </>
            }
        />
        <PrintSummary data={data} />
    </>
    );
};

type ErrorScreenProps = {
    message: string;
    /** Hidden when retrying can't help (the answers themselves were rejected). */
    canRetry: boolean;
    retrying: boolean;
    onRetry: () => void;
    onBack: () => void;
};

/** Replaces the form when sending fails. Answers are kept, so "Back to review" loses nothing. */
export const ErrorScreen = ({ message, canRetry, retrying, onRetry, onBack }: ErrorScreenProps) => {
    const { t } = useContactText();
    return (
    <ResultLayout
        role="alert"
        icon={AlertCircleIcon}
        iconClassName="text-[#D92D20]"
        title={t("result.errorTitle")}
        description={message}
        actions={
            <>
                <button type="button" onClick={onBack} disabled={retrying} className={SECONDARY_BUTTON}>
                    <ArrowLeftIcon className="size-5" />
                    {t("result.backToReview")}
                </button>
                {canRetry && (
                    <button type="button" onClick={onRetry} disabled={retrying} className={SECONDARY_BUTTON}>
                        {!retrying && <RepeatIcon className="size-5" />}
                        {retrying ? t("form.sending") : t("result.tryAgain")}
                    </button>
                )}
                <CallButton />
            </>
        }
    />
    );
};
