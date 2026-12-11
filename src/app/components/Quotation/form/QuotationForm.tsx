"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightIcon } from "../office/icons";
import { INITIAL_DATA, STEPS, type QuotationData } from "./data";
import StepTabs from "./StepTabs";
import PropertyStep from "./steps/PropertyStep";

/*
 * Next button fill, taken from the design's layers: a #2565B3 → #1A5192 gradient
 * with #171717 "plus-lighter" on top, pre-blended here so CSS renders the same
 * colours. Disabled = the design's 50% layer opacity.
 */
const NEXT_ENABLED_BG =
    "linear-gradient(351deg, rgb(34.2 85.4 147.8) -9.2px, rgb(34.2 85.4 147.8) 110.6px, rgb(25.4 69.4 121.4) 228.1px)";
const NEXT_DISABLED_BG =
    "linear-gradient(351deg, rgb(50.8 98.8 157.3) -9.2px, rgb(42.5 83.8 132.5) 228.1px)";

const QuotationForm = () => {
    const [step, setStep] = useState(1);
    const [maxReachedStep, setMaxReachedStep] = useState(1);
    const [data, setData] = useState<QuotationData>(INITIAL_DATA);

    const updateData = (patch: Partial<QuotationData>) => setData((prev) => ({ ...prev, ...patch }));

    const canContinue = step === 1 ? data.propertyType !== null : true;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!canContinue || step >= STEPS.length) return;
        const next = step + 1;
        setStep(next);
        setMaxReachedStep((max) => Math.max(max, next));
    };

    return (
        <form
            id="quotation-form"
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

            <div className="mt-[47px] min-h-[587px]">
                {step === 1 && <PropertyStep data={data} onChange={updateData} />}
            </div>

            <hr className="h-px border-0 bg-[#D5D7DA]" />

            <button
                type="submit"
                disabled={!canContinue}
                style={{ backgroundImage: canContinue ? NEXT_ENABLED_BG : NEXT_DISABLED_BG }}
                className="mt-10 flex h-16 w-full items-center justify-center gap-2 rounded-[2px] text-lg text-white shadow-[0_1px_8px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.1),inset_0_0_0_1px_rgba(255,255,255,0.12)] disabled:cursor-not-allowed disabled:opacity-50"
            >
                Next
                <ArrowRightIcon className="size-5" />
            </button>
        </form>
    );
};

export default QuotationForm;
