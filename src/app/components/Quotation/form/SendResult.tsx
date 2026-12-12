"use client";

import type { ComponentType, ReactNode } from "react";
import { createPortal } from "react-dom";
import { PhoneCallIcon, RepeatIcon } from "../office/icons";
import type { QuotationData } from "./data";
import {
    AlertCircleIcon,
    ArrowLeftIcon,
    CheckCircleIcon,
    CheckIcon,
    PlusIcon,
    PrinterIcon,
} from "./icons";
import ReviewStep from "./steps/ReviewStep";

export const PHONE_DISPLAY = "012 217 312";
const PHONE_HREF = "tel:012217312";

/** Focused when a result screen appears. Only one screen shows at a time. */
export const RESULT_HEADING_ID = "quote-result-heading";

/** The client's process; sending the form completes the first step. */
const PROCESS_STEPS = [
    "Request a quotation, online or by phone",
    "Site visit by our technical sales team",
    "Proposal with scope, schedule and price",
    "Start, with regular quality checks",
];

const SECONDARY_BUTTON =
    "flex h-9 items-center justify-center gap-2 rounded-[2px] bg-white px-6 text-sm text-[#2565B3] shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1)] disabled:cursor-not-allowed disabled:opacity-50 xl:h-12 xl:w-[200px] xl:text-base";

/** Mobile: the same dark blue as the form's Next button. Desktop: a lighter blue. As designed. */
const CallButton = () => (
    <a
        href={PHONE_HREF}
        className="flex h-9 items-center justify-center gap-2 rounded-[2px] bg-linear-to-r from-[#2565B3] to-[#1A5192] px-6 text-sm text-white xl:h-12 xl:from-[#4A7AB5] xl:to-[#558ACC] xl:text-base shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1),inset_0_0_0_1px_rgba(255,255,255,0.12)] xl:flex-1"
    >
        <PhoneCallIcon className="size-5" />
        Call {PHONE_DISPLAY}
    </a>
);

type ResultLayoutProps = {
    role: "status" | "alert";
    icon: ComponentType<{ className?: string }>;
    iconClassName: string;
    title: string;
    description: string;
    children?: ReactNode;
    actions: ReactNode;
};

const ResultLayout = ({ role, icon: Icon, iconClassName, title, description, children, actions }: ResultLayoutProps) => (
    <div role={role} className="print:hidden">
        <Icon className={`size-12 xl:size-10 ${iconClassName}`} />
        <h3
            id={RESULT_HEADING_ID}
            tabIndex={-1}
            className="mt-3.5 text-[28px] leading-9 text-[#181D27] outline-none xl:mt-7"
        >
            {title}
        </h3>
        <p className="mt-3 text-base leading-5 text-[#535862] xl:text-sm">{description}</p>
        {children}
        {/* Mobile: full-width buttons, one under the other. Desktop: one row. */}
        <div className={`${children ? "mt-3" : "mt-6"} flex flex-col gap-2 xl:mt-8 xl:flex-row xl:gap-3.5`}>
            {actions}
        </div>
    </div>
);

/** Shown on paper only: what the visitor sent, via the browser's print dialog. */
const PrintSummary = ({ data }: { data: QuotationData }) =>
    createPortal(
        <div className="print-area hidden bg-white p-8 text-[#181D27] print:block">
            <h1 className="text-2xl leading-8">Quotation request summary</h1>
            <p className="mt-2 mb-6 text-sm leading-5 text-[#535862]">
                Sent on {new Date().toLocaleDateString("en-GB", { dateStyle: "long" })}. Our technical sales team will
                contact you to arrange a site visit. Questions? Call {PHONE_DISPLAY}.
            </p>
            <ReviewStep data={data} />
        </div>,
        document.body,
    );

type SuccessScreenProps = {
    data: QuotationData;
    onStartOver: () => void;
};

/** Replaces the form once the request is sent. */
export const SuccessScreen = ({ data, onStartOver }: SuccessScreenProps) => (
    <>
        <ResultLayout
            role="status"
            icon={CheckCircleIcon}
            iconClassName="text-[#2565B3]"
            title="Thank you."
            description="Your request has been recorded. A member of our technical sales team will contact you to arrange a site visit."
            actions={
                <>
                    <button type="button" onClick={onStartOver} className={SECONDARY_BUTTON}>
                        <PlusIcon className="size-5" />
                        New request
                    </button>
                    <button type="button" onClick={() => window.print()} className={SECONDARY_BUTTON}>
                        <PrinterIcon className="size-5" />
                        Print summary
                    </button>
                    <CallButton />
                </>
            }
        >
            {/* Mobile: 48px rows with a line between them. Desktop: no lines, 28px apart. */}
            <ol aria-label="What happens next" className="mt-3 flex flex-col xl:mt-10 xl:gap-7 xl:pl-3">
                {PROCESS_STEPS.map((label, index) => {
                    const done = index === 0;
                    return (
                        <li
                            key={label}
                            className="flex h-12 items-center gap-4 border-t border-[#D5D7DA] text-sm leading-5 xl:h-auto xl:border-t-0"
                        >
                            {/* Mobile: 24px empty circles, 20px done circle. Desktop: all 20px. */}
                            <span className="flex size-6 shrink-0 items-center justify-center xl:size-5">
                                {done ? (
                                    <span className="flex size-5 items-center justify-center rounded-full bg-[#2565B3] text-white">
                                        <CheckIcon className="size-5" />
                                    </span>
                                ) : (
                                    <span className="size-6 rounded-full border border-[#D5D7DA] bg-white xl:size-5" />
                                )}
                            </span>
                            <span className={done ? "font-medium text-[#181D27]" : "text-[#535862]"}>
                                {done && <span className="sr-only">Done: </span>}
                                {label}
                            </span>
                        </li>
                    );
                })}
            </ol>
        </ResultLayout>
        <PrintSummary data={data} />
    </>
);

type ErrorScreenProps = {
    message: string;
    /** Hidden when retrying can't help (the answers themselves were rejected). */
    canRetry: boolean;
    retrying: boolean;
    onRetry: () => void;
    onBack: () => void;
};

/** Replaces the form when sending fails. Answers are kept, so "Back to review" loses nothing. */
export const ErrorScreen = ({ message, canRetry, retrying, onRetry, onBack }: ErrorScreenProps) => (
    <ResultLayout
        role="alert"
        icon={AlertCircleIcon}
        iconClassName="text-[#D92D20]"
        title="We couldn't send your request."
        description={message}
        actions={
            <>
                <button type="button" onClick={onBack} disabled={retrying} className={SECONDARY_BUTTON}>
                    <ArrowLeftIcon className="size-5" />
                    Back to review
                </button>
                {canRetry && (
                    <button type="button" onClick={onRetry} disabled={retrying} className={SECONDARY_BUTTON}>
                        {!retrying && <RepeatIcon className="size-5" />}
                        {retrying ? "Sending…" : "Try again"}
                    </button>
                )}
                <CallButton />
            </>
        }
    />
);
