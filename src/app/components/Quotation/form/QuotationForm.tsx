"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRightIcon } from "../office/icons";
import { sendQuotationRequest, type SendQuotationResult } from "./actions";
import { INITIAL_DATA, STEPS, type QuotationData } from "./data";
import { ArrowLeftIcon, CheckIcon, InfoCircleIcon } from "./icons";
import StepTabs from "./StepTabs";
import DetailsStep from "./steps/DetailsStep";
import PropertyStep from "./steps/PropertyStep";
import ReviewStep from "./steps/ReviewStep";
import ServicesStep from "./steps/ServicesStep";
import {
    DETAILS_FIELDS,
    DETAILS_FIELD_IDS,
    PROPERTY_FIELDS,
    PROPERTY_FIELD_IDS,
    validateDetails,
    validateProperty,
} from "./validation";

/*
 * Next button fill, taken from the design's layers: a #2565B3 → #1A5192 gradient
 * with #171717 "plus-lighter" on top, pre-blended here so CSS renders the same
 * colours. Disabled = the design's 50% layer opacity.
 */
const NEXT_ENABLED_BG =
    "linear-gradient(351deg, rgb(34.2 85.4 147.8) -9.2px, rgb(34.2 85.4 147.8) 110.6px, rgb(25.4 69.4 121.4) 228.1px)";
/** Same fill, re-angled for the narrower Next button that sits beside Back. */
const NEXT_ENABLED_BG_WITH_BACK =
    "linear-gradient(348.4deg, rgb(34.2 85.4 147.8) -9.1px, rgb(34.2 85.4 147.8) 109.7px, rgb(25.4 69.4 121.4) 226.3px)";
/** Desktop only: on mobile the design shows the disabled Next as a faded white button. */
const NEXT_DISABLED_BG =
    "linear-gradient(351deg, rgb(50.8 98.8 157.3) -9.2px, rgb(42.5 83.8 132.5) 228.1px)";

/*
 * Desktop spacing differs per step in the design: gap above the step content,
 * gap above the divider, and the button row's top margin and gap.
 */
const DESKTOP_SPACING: Record<number, { body: string; buttons: string }> = {
    1: { body: "xl:mt-[29.5px] xl:pb-[22px]", buttons: "xl:mt-6 xl:gap-4" },
    2: { body: "xl:mt-[29.5px] xl:pb-6", buttons: "xl:mt-6 xl:gap-4" },
    3: { body: "xl:mt-[29.5px] xl:pb-8", buttons: "xl:mt-8 xl:gap-4" },
    4: { body: "xl:mt-[37.5px] xl:pb-8", buttons: "xl:mt-8 xl:gap-6" },
};

const PHONE_DISPLAY = "012 217 312";
const SUCCESS_HEADING_ID = "quote-sent-heading";

/** What the visitor sees when sending fails. Not in the design. */
const SEND_ERRORS: Record<Extract<SendQuotationResult, { ok: false }>["reason"], string> = {
    failed: `Sorry, we couldn't send your request. Please check your internet connection and try again, or call us on ${PHONE_DISPLAY}.`,
    "rate-limited": `You've sent several requests in a short time. Please wait a few minutes and try again, or call us on ${PHONE_DISPLAY}.`,
    invalid: "Some answers are missing or not valid. Please check each step and try again.",
};

const ErrorIcon = InfoCircleIcon;

type SuccessMessageProps = {
    name: string;
    email: string;
    phone: string;
    onStartOver: () => void;
};

/** Shown in place of the form once the request is sent. Not in the design. */
const SuccessMessage = ({ name, email, phone, onStartOver }: SuccessMessageProps) => (
    <div role="status" className="flex flex-col items-center py-10 text-center xl:py-16">
        <span className="flex size-16 items-center justify-center rounded-full bg-[#2565B3] text-white">
            <CheckIcon className="size-10" />
        </span>
        <h3
            id={SUCCESS_HEADING_ID}
            tabIndex={-1}
            className="mt-6 text-2xl leading-8 text-[#181D27] outline-none xl:text-[30px] xl:leading-[38px]"
        >
            Request sent
        </h3>
        <p className="mt-3 max-w-[520px] text-base leading-6 text-[#181D27]/70 xl:text-lg xl:leading-7">
            We&apos;ve received your quote request.
        </p>
        {/* Same blue fill as the Next button, so it stands out on the light card. */}
        <button
            type="button"
            onClick={onStartOver}
            style={{ backgroundImage: NEXT_ENABLED_BG }}
            className="mt-8 flex h-12 items-center justify-center rounded-[2px] px-6 text-base text-white shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1),inset_0_0_0_1px_rgba(255,255,255,0.12)]"
        >
            Send another request
        </button>
    </div>
);

const QuotationForm = () => {
    const [step, setStep] = useState(1);
    const [maxReachedStep, setMaxReachedStep] = useState(1);
    const [data, setData] = useState<QuotationData>(INITIAL_DATA);

    const [showPropertyErrors, setShowPropertyErrors] = useState(false);
    const [showServicesError, setShowServicesError] = useState(false);
    const [showDetailsErrors, setShowDetailsErrors] = useState(false);

    const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "sent">("idle");
    const [submitError, setSubmitError] = useState<string | null>(null);
    const successRef = useRef<HTMLDivElement>(null);
    const honeypotRef = useRef<HTMLInputElement>(null);

    // Once sent, the card gets much shorter: bring the success message into view
    // and move keyboard / screen reader focus to it.
    useEffect(() => {
        if (submitStatus !== "sent") return;
        successRef.current?.scrollIntoView({ block: "start" });
        document.getElementById(SUCCESS_HEADING_ID)?.focus({ preventScroll: true });
    }, [submitStatus]);

    const updateData = (patch: Partial<QuotationData>) => setData((prev) => ({ ...prev, ...patch }));

    const detailsErrors = validateDetails(data);
    const detailsValid = Object.keys(detailsErrors).length === 0;

    const canContinue = step === 1 ? data.propertyType !== null : true;

    const isReview = step === STEPS.length;
    const PROPERTY_STEP = 1;
    const SERVICES_STEP = 2;
    const DETAILS_STEP = 3;

    const propertyErrors = validateProperty(data);
    const propertyValid = data.propertyType !== null && Object.keys(propertyErrors).length === 0;

    /** Shows the step 1 errors and focuses the first field with a problem. */
    const revealPropertyErrors = () => {
        setShowPropertyErrors(true);
        setStep(PROPERTY_STEP);
        const firstInvalid = PROPERTY_FIELDS.find((field) => propertyErrors[field]);
        if (firstInvalid) {
            requestAnimationFrame(() => document.getElementById(PROPERTY_FIELD_IDS[firstInvalid])?.focus());
        }
    };

    // Step 2 needs at least one service and a contract type.
    const hasServices = data.services.length > 0;
    const servicesValid = hasServices && data.contractType !== null;

    /** Shows the step 2 errors and focuses the first unanswered question. */
    const revealServicesError = () => {
        setShowServicesError(true);
        setStep(SERVICES_STEP);
        const firstInvalid = hasServices ? 'input[name="contractType"]' : 'input[name="services"]';
        requestAnimationFrame(() => document.querySelector<HTMLInputElement>(firstInvalid)?.focus());
    };

    /** Shows every step 3 error and moves focus to the first invalid field. */
    const revealDetailsErrors = () => {
        setShowDetailsErrors(true);
        setStep(DETAILS_STEP);
        const firstInvalid = DETAILS_FIELDS.find((field) => detailsErrors[field]);
        if (firstInvalid) {
            // Wait a frame so step 3 is rendered if we just switched to it.
            requestAnimationFrame(() => document.getElementById(DETAILS_FIELD_IDS[firstInvalid])?.focus());
        }
    };

    /** Moves to a step, but never past a step whose required answers are missing. */
    const goToStep = (target: number) => {
        if (target > PROPERTY_STEP && !propertyValid) {
            revealPropertyErrors();
            return;
        }
        if (target > SERVICES_STEP && !servicesValid) {
            revealServicesError();
            return;
        }
        if (target > DETAILS_STEP && !detailsValid) {
            revealDetailsErrors();
            return;
        }
        setStep(target);
        setMaxReachedStep((max) => Math.max(max, target));
    };

    const sendRequest = async () => {
        if (!propertyValid) {
            revealPropertyErrors();
            return;
        }
        if (!servicesValid) {
            revealServicesError();
            return;
        }
        if (!detailsValid) {
            revealDetailsErrors();
            return;
        }

        setSubmitStatus("sending");
        setSubmitError(null);
        try {
            const result = await sendQuotationRequest(data, honeypotRef.current?.value ?? "");
            if (result.ok) {
                setSubmitStatus("sent");
                return;
            }
            setSubmitError(SEND_ERRORS[result.reason]);
        } catch {
            // Network down, server unreachable, etc.
            setSubmitError(SEND_ERRORS.failed);
        }
        setSubmitStatus("idle");
    };

    /** Clears everything so the visitor can send a new request. */
    const startOver = () => {
        setData(INITIAL_DATA);
        setStep(1);
        setMaxReachedStep(1);
        setShowPropertyErrors(false);
        setShowServicesError(false);
        setShowDetailsErrors(false);
        setSubmitError(null);
        setSubmitStatus("idle");
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!canContinue || submitStatus === "sending") return;
        if (isReview) {
            sendRequest();
            return;
        }
        goToStep(step + 1);
    };

    const showBack = step > 1;
    const sending = submitStatus === "sending";

    if (submitStatus === "sent") {
        return (
            <div ref={successRef} className="rounded-2xl bg-[#FAFAFA] px-4 py-6 xl:p-14">
                <SuccessMessage name={data.fullName} email={data.email} phone={data.phone} onStartOver={startOver} />
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            aria-busy={sending}
            className="rounded-2xl bg-[#FAFAFA] px-4 py-6 xl:p-14"
        >
            {/* Honeypot: hidden from people, but bots fill in every field. Leave it empty. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="quote-website">Website</label>
                <input ref={honeypotRef} id="quote-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <p className="text-xs leading-[13px] font-medium text-[#181D27]">
                Step {step} of {STEPS.length}
            </p>

            <div className="mt-[25px]">
                <StepTabs currentStep={step} maxReachedStep={maxReachedStep} onSelect={goToStep} />
            </div>

            <div className={`mt-6 pb-6 ${DESKTOP_SPACING[step].body}`}>
                {step === 1 && (
                    <PropertyStep
                        data={data}
                        onChange={updateData}
                        errors={propertyErrors}
                        showAllErrors={showPropertyErrors}
                    />
                )}
                {step === 2 && (
                    <ServicesStep data={data} onChange={updateData} showError={showServicesError} />
                )}
                {step === 3 && (
                    <DetailsStep
                        data={data}
                        onChange={updateData}
                        errors={detailsErrors}
                        showAllErrors={showDetailsErrors}
                    />
                )}
                {step === 4 && <ReviewStep data={data} onEdit={setStep} />}
            </div>

            <hr className="h-px border-0 bg-[#D5D7DA]" />

            {submitError && (
                <div
                    role="alert"
                    className="mt-6 flex gap-3 rounded-[2px] border-l-4 border-[#D92D20] bg-[#FEF3F2] px-4 py-3 text-sm leading-5 text-[#912018]"
                >
                    <ErrorIcon className="mt-px size-[18px] shrink-0" />
                    <p>{submitError}</p>
                </div>
            )}

            <div className={`mt-6 flex gap-2 ${DESKTOP_SPACING[step].buttons}`}>
                {showBack && (
                    <button
                        type="button"
                        disabled={sending}
                        onClick={() => setStep((current) => current - 1)}
                        className="flex h-14 w-[113px] shrink-0 xl:h-16 xl:w-[230px] items-center justify-center gap-2 rounded-[2px] bg-white text-lg text-[#2565B3] shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1)]"
                    >
                        <ArrowLeftIcon className="size-5" />
                        <span className="[text-shadow:0_0.5px_4px_rgba(0,0,0,0.12)]">Back</span>
                    </button>
                )}
                <button
                    type="submit"
                    disabled={!canContinue}
                    style={{
                        backgroundImage: !canContinue
                            ? NEXT_DISABLED_BG
                            : showBack
                              ? NEXT_ENABLED_BG_WITH_BACK
                              : NEXT_ENABLED_BG,
                    }}
                    className="flex h-14 flex-1 items-center justify-center gap-2 rounded-[2px] text-lg text-white shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1),inset_0_0_0_1px_rgba(255,255,255,0.12)] disabled:cursor-not-allowed disabled:opacity-50 max-xl:disabled:bg-[#FBFBFB] max-xl:disabled:bg-none! max-xl:disabled:text-[#2565B3] xl:h-16"
                >
                    {isReview ? (sending ? "Sending…" : "Send request") : "Next"}
                    {!sending && <ArrowRightIcon className="size-5" />}
                </button>
            </div>
        </form>
    );
};

export default QuotationForm;
