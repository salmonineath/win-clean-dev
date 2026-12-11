import { STEPS } from "./data";

type StepTabsProps = {
    currentStep: number;
    /** Furthest step the user has reached; tabs up to it can be revisited. */
    maxReachedStep: number;
    onSelect: (step: number) => void;
};

const StepTabs = ({ currentStep, maxReachedStep, onSelect }: StepTabsProps) => {
    return (
        <ol className="relative grid grid-cols-4">
            {/* Mobile only: thin line running behind the step badges. */}
            <span aria-hidden="true" className="absolute inset-x-0 top-[13px] h-[0.6px] bg-[#D5D7DA] xl:hidden" />
            {STEPS.map(({ number, label }) => {
                const isActive = number <= currentStep;
                // On mobile the first tab is left-aligned and the rest are centred in their column.
                const mobileAlign = number === 1 ? "items-start text-left" : "items-center text-center";

                return (
                    <li key={number} className="relative">
                        {/* Desktop: line from this badge to the next one, blue up to the current step. */}
                        <span
                            aria-hidden="true"
                            className={`absolute top-[15.5px] right-0 left-8 hidden h-px xl:block ${
                                isActive ? "bg-[#2565B3]" : "bg-[#D5D7DA]"
                            }`}
                        />
                        <button
                            type="button"
                            onClick={() => onSelect(number)}
                            disabled={number > maxReachedStep}
                            aria-current={number === currentStep ? "step" : undefined}
                            className={`flex h-full w-full flex-col border-b-2 pb-[23px] disabled:cursor-default xl:items-start xl:border-b-0 xl:pb-0 xl:text-left ${mobileAlign} ${
                                isActive ? "border-[#1A5192]" : "border-[#D5D7DA]"
                            }`}
                        >
                            <span
                                className={`flex size-8 items-center justify-center rounded-full text-base ${
                                    isActive ? "bg-[#1A5192] text-white" : "bg-[#F5F5F5] text-[#2565B3] xl:text-[#1A5192]"
                                }`}
                            >
                                {String(number).padStart(2, "0")}
                            </span>
                            <span
                                className={`mt-[15px] text-xs leading-4 text-[#181D27] xl:mt-[6.5px] xl:text-lg xl:leading-7 ${
                                    isActive ? "" : "xl:text-[#181D27]/70"
                                }`}
                            >
                                {label}
                            </span>
                        </button>
                    </li>
                );
            })}
        </ol>
    );
};

export default StepTabs;
