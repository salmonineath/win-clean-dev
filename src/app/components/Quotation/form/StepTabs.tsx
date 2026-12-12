import { useContactText } from "../useContactText";
import { STEPS } from "./data";

type StepTabsProps = {
    currentStep: number;
    /** Furthest step the user has reached; tabs up to it can be revisited. */
    maxReachedStep: number;
    onSelect: (step: number) => void;
};

const StepTabs = ({ currentStep, maxReachedStep, onSelect }: StepTabsProps) => {
    const { t } = useContactText();
    return (
        // Columns from the design: step 1 is just its badge (its label overflows to the right),
        // steps 2–4 take the space up to their badge, which sits at the right of the column.
        <ol className="grid grid-cols-[32px_124fr_86.5fr_86.5fr] xl:grid-cols-[32px_399.8fr_348.1fr_348.1fr]">
            {STEPS.map(({ number }) => {
                const isActive = number <= currentStep;
                // The line leading to the next step is half blue: the current step is in progress.
                const isNext = number === currentStep + 1;

                return (
                    <li key={number} className="relative">
                        {/* Line from the previous badge to this one. */}
                        {number > 1 && (
                            <span
                                aria-hidden="true"
                                className={`absolute top-[15.5px] right-8 left-0 h-px ${
                                    isActive ? "bg-[#2565B3]" : "bg-[#D5D7DA]"
                                }`}
                            >
                                {isNext && <span className="absolute inset-y-0 left-0 w-1/2 bg-[#2565B3]" />}
                            </span>
                        )}
                        <button
                            type="button"
                            onClick={() => onSelect(number)}
                            disabled={number > maxReachedStep}
                            aria-current={number === currentStep ? "step" : undefined}
                            className={`flex w-full flex-col disabled:cursor-default ${
                                number === 1 ? "items-start text-left" : "items-end text-right"
                            }`}
                        >
                            <span
                                className={`relative flex size-8 shrink-0 items-center justify-center rounded-full text-base ${
                                    isActive ? "bg-[#1A5192] text-white" : "bg-[#F5F5F5] text-[#2565B3]"
                                }`}
                            >
                                {String(number).padStart(2, "0")}
                            </span>
                            <span
                                className={`mt-1.5 text-xs leading-4 whitespace-nowrap xl:text-base xl:leading-6 ${
                                    isActive ? "text-[#1A5192]" : "text-[#181D27]/70"
                                }`}
                            >
                                {/* Mobile uses shorter labels so the Khmer ones fit (as in the Khmer mobile design). */}
                                <span className="xl:hidden">{t(`form.stepsShort.${number}`)}</span>
                                <span className="hidden xl:inline">{t(`form.steps.${number}`)}</span>
                            </span>
                        </button>
                    </li>
                );
            })}
        </ol>
    );
};

export default StepTabs;
