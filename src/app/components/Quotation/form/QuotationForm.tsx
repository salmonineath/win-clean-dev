"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightIcon } from "../office/icons";
import { INITIAL_DATA, STEPS, type QuotationData } from "./data";
import { ArrowLeftIcon } from "./icons";
import StepTabs from "./StepTabs";
import DetailsStep from "./steps/DetailsStep";
import PropertyStep from "./steps/PropertyStep";
import ReviewStep from "./steps/ReviewStep";
import ServicesStep from "./steps/ServicesStep";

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
const NEXT_DISABLED_BG =
    "linear-gradient(351deg, rgb(50.8 98.8 157.3) -9.2px, rgb(42.5 83.8 132.5) 228.1px)";

const QuotationForm = () => {
    const [step, setStep] = useState(1);
    const [maxReachedStep, setMaxReachedStep] = useState(1);
    const [data, setData] = useState<QuotationData>(INITIAL_DATA);

    const updateData = (patch: Partial<QuotationData>) => setData((prev) => ({ ...prev, ...patch }));

    const canContinue = step === 1 ? data.propertyType !== null : true;

    const isReview = step === STEPS.length;

    const sendRequest = () => {
        // TODO: no endpoint or success screen is designed yet. Hook up the
        // quotation API here once it exists; `data` holds every answer.
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!canContinue) return;
        if (isReview) {
            sendRequest();
            return;
        }
        const next = step + 1;
        setStep(next);
        setMaxReachedStep((max) => Math.max(max, next));
    };

    const showBack = step > 1;

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl bg-[#FAFAFA] p-14"
        >
            <p className="text-xs leading-[13px] font-medium text-[#181D27]">
                Step {step} of {STEPS.length}
            </p>

            <div className="mt-[25px]">
                <StepTabs currentStep={step} maxReachedStep={maxReachedStep} onSelect={setStep} />
            </div>

            <div className="mt-[47px] min-h-[587px] pb-10">
                {step === 1 && <PropertyStep data={data} onChange={updateData} />}
                {step === 2 && <ServicesStep data={data} onChange={updateData} />}
                {step === 3 && <DetailsStep data={data} onChange={updateData} />}
                {step === 4 && <ReviewStep data={data} onEdit={setStep} />}
            </div>

            <hr className="h-px border-0 bg-[#D5D7DA]" />

            <div className="mt-10 flex gap-6">
                {showBack && (
                    <button
                        type="button"
                        onClick={() => setStep((current) => current - 1)}
                        className="flex h-16 w-[230px] shrink-0 items-center justify-center gap-2 rounded-[2px] bg-white text-lg text-[#2565B3] shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1)]"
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
                    className="flex h-16 flex-1 items-center justify-center gap-2 rounded-[2px] text-lg text-white shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1),inset_0_0_0_1px_rgba(255,255,255,0.12)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isReview ? "Send request" : "Next"}
                    <ArrowRightIcon className="size-5" />
                </button>
            </div>
        </form>
    );
};

export default QuotationForm;
