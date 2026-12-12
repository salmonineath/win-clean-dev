"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRightIcon } from "../office/icons";
import { sendQuotationRequest, type SendQuotationResult } from "./actions";
import { INITIAL_DATA, STEPS, type QuotationData } from "./data";
import { clearDraft, hasAnswers, loadDraft, saveDraft } from "./draft";
import DraftBanner from "./DraftBanner";
import { ArrowLeftIcon } from "./icons";
import { ErrorScreen, PHONE_DISPLAY, RESULT_HEADING_ID, SuccessScreen } from "./SendResult";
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
 * Desktop spacing from the design: gap above the step content, and the button
 * row's top margin and gap. The Review step sits a little lower and its buttons
 * further apart. (Desktop has no divider above the buttons.)
 */
const DESKTOP_SPACING: Record<number, { body: string; buttons: string }> = {
    1: { body: "xl:mt-7", buttons: "xl:mt-6 xl:gap-4" },
    2: { body: "xl:mt-7", buttons: "xl:mt-6 xl:gap-4" },
    3: { body: "xl:mt-7", buttons: "xl:mt-6 xl:gap-4" },
    4: { body: "xl:mt-[37.5px]", buttons: "xl:mt-8 xl:gap-6" },
};

/** Card around the form; desktop colour and shadow from the design. */
const CARD_CLASS =
    "rounded-2xl bg-[#FAFAFA] px-4 py-6 xl:bg-[#F5F5F5] xl:p-14 xl:shadow-[0_18px_25px_rgba(0,0,0,0.18)]";

type SendErrorReason = Extract<SendQuotationResult, { ok: false }>["reason"];

/** What the visitor sees when sending fails. Not in the design. */
const SEND_ERRORS: Record<SendErrorReason, string> = {
    failed: `Sorry, we couldn't send your request. Please check your internet connection and try again, or call us on ${PHONE_DISPLAY}.`,
    "rate-limited": `You've sent several requests in a short time. Please wait a few minutes and try again, or call us on ${PHONE_DISPLAY}.`,
    invalid: "Some answers are missing or not valid. Please check each step and try again.",
};

const QuotationForm = () => {
    const [step, setStep] = useState(1);
    const [maxReachedStep, setMaxReachedStep] = useState(1);
    const [data, setData] = useState<QuotationData>(INITIAL_DATA);

    const [showPropertyErrors, setShowPropertyErrors] = useState(false);
    const [showServicesError, setShowServicesError] = useState(false);
    const [showDetailsErrors, setShowDetailsErrors] = useState(false);

    const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "sent">("idle");
    // Set while the error screen shows; kept during "Try again" so the screen stays put.
    const [submitError, setSubmitError] = useState<SendErrorReason | null>(null);
    const resultRef = useRef<HTMLDivElement>(null);
    const honeypotRef = useRef<HTMLInputElement>(null);

    // Unsent answers are kept in this browser (see draft.ts). The saved draft is read
    // after the first render, so the server HTML and the first client render match.
    const [draftRestored, setDraftRestored] = useState(false);
    const [draftChecked, setDraftChecked] = useState(false);
    useEffect(() => {
        const draft = loadDraft();
        // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only data, read once after hydration.
        setDraftChecked(true);
        if (!draft) return;
        setData(draft.data);
        setStep(draft.step);
        setMaxReachedStep(draft.maxReachedStep);
        setDraftRestored(true);
    }, []);

    // Save on every change once the draft has been read (so it isn't overwritten by
    // the empty form), and forget it when there's nothing to keep or it was sent.
    useEffect(() => {
        if (!draftChecked) return;
        if (submitStatus === "sent" || !hasAnswers(data)) clearDraft();
        else saveDraft({ data, step, maxReachedStep });
    }, [draftChecked, data, step, maxReachedStep, submitStatus]);

    // The result screens are much shorter than the form: bring the one that just
    // appeared into view and move keyboard / screen reader focus to its heading.
    const resultScreen = submitStatus === "sent" ? "success" : submitError !== null ? "error" : null;
    useEffect(() => {
        if (!resultScreen) return;
        resultRef.current?.scrollIntoView({ block: "start" });
        document.getElementById(RESULT_HEADING_ID)?.focus({ preventScroll: true });
    }, [resultScreen]);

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
        try {
            const result = await sendQuotationRequest(data, honeypotRef.current?.value ?? "");
            if (result.ok) {
                setSubmitError(null);
                setSubmitStatus("sent");
                return;
            }
            setSubmitError(result.reason);
        } catch {
            // Network down, server unreachable, etc.
            setSubmitError("failed");
        }
        setSubmitStatus("idle");
    };

    /** Clears everything so the visitor can send a new request. */
    const startOver = () => {
        clearDraft();
        setDraftRestored(false);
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
            <div ref={resultRef} className="rounded-2xl bg-[#FAFAFA] px-4 py-6 xl:px-12 xl:py-12">
                <SuccessScreen data={data} onStartOver={startOver} />
            </div>
        );
    }

    if (submitError) {
        return (
            <div ref={resultRef} className="rounded-2xl bg-[#FAFAFA] px-4 py-6 xl:px-12 xl:py-12">
                <ErrorScreen
                    message={SEND_ERRORS[submitError]}
                    canRetry={submitError !== "invalid"}
                    retrying={sending}
                    onRetry={sendRequest}
                    onBack={() => setSubmitError(null)}
                />
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            aria-busy={sending}
            className={CARD_CLASS}
        >
            {/* Honeypot: hidden from people, but bots fill in every field. Leave it empty. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="quote-website">Website</label>
                <input ref={honeypotRef} id="quote-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <p className="text-xs leading-[13px] font-medium text-[#181D27]">
                Step {step} of {STEPS.length}
            </p>

            <div className="mt-[25px] xl:mt-[17px]">
                <StepTabs currentStep={step} maxReachedStep={maxReachedStep} onSelect={goToStep} />
            </div>

            <div className={`mt-6 pb-6 xl:pb-0 ${DESKTOP_SPACING[step].body}`}>
                {/* The design shows the banner on the question steps, not on Review. */}
                {draftRestored && !isReview && (
                    <DraftBanner onClear={startOver} onDismiss={() => setDraftRestored(false)} />
                )}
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

            <hr className="h-px border-0 bg-[#D5D7DA] xl:hidden" />

            <div className={`mt-6 flex gap-2 ${DESKTOP_SPACING[step].buttons}`}>
                {showBack && (
                    <button
                        type="button"
                        disabled={sending}
                        onClick={() => setStep((current) => current - 1)}
                        className="flex h-14 w-[113px] shrink-0 xl:h-[52px] xl:w-[230px] items-center justify-center gap-2 rounded-[2px] bg-white text-lg text-[#2565B3] shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1)]"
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
                    className="flex h-14 flex-1 items-center justify-center gap-2 rounded-[2px] text-lg text-white shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1),inset_0_0_0_1px_rgba(255,255,255,0.12)] disabled:cursor-not-allowed disabled:opacity-50 max-xl:disabled:bg-[#FBFBFB] max-xl:disabled:bg-none! max-xl:disabled:text-[#2565B3] xl:h-[52px]"
                >
                    {isReview ? (sending ? "Sending…" : "Send request") : "Next"}
                    {!sending && <ArrowRightIcon className="size-5" />}
                </button>
            </div>
        </form>
    );
};

export default QuotationForm;
