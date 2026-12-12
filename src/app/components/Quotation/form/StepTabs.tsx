import { STEPS } from "./data";

type StepTabsProps = {
    currentStep: number;
    /** Furthest step the user has reached; tabs up to it can be revisited. */
    maxReachedStep: number;
    onSelect: (step: number) => void;
};

const StepTabs = ({ currentStep, maxReachedStep, onSelect }: StepTabsProps) => {
    return (
        // Desktop columns from the design: step 1 is just its badge (its label overflows to the right),
        // steps 2–4 take the space up to their badge, which sits at the right of the column.
        <ol className="relative grid grid-cols-4 xl:grid-cols-[32px_399.8fr_348.1fr_348.1fr]">
            {/* Mobile only: thin line running behind the step badges. */}
            <span aria-hidden="true" className="absolute inset-x-0 top-[13px] h-[0.6px] bg-[#D5D7DA] xl:hidden" />
            {STEPS.map(({ number, label }) => {
                const isActive = number <= currentStep;
                // The line leading to the next step is half blue: the current step is in progress.
                const isNext = number === currentStep + 1;
                // On mobile the first tab is left-aligned and the rest are centred in their column.
                const mobileAlign = number === 1 ? "items-start text-left" : "items-center text-center";
                // Desktop: step 1 left-aligned, the others right-aligned under their badge.
                const desktopAlign = number === 1 ? "xl:items-start xl:text-left" : "xl:items-end xl:text-right";

                return (
                    <li key={number} className="relative">
                        {/* Desktop: line from the previous badge to this one. */}
                        {number > 1 && (
                            <span
                                aria-hidden="true"
                                className={`absolute top-[15.5px] right-8 left-0 hidden h-px xl:block ${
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
                            className={`flex h-full w-full flex-col border-b-2 pb-[23px] disabled:cursor-default xl:border-b-0 xl:pb-0 ${mobileAlign} ${desktopAlign} ${
                                isActive ? "border-[#1A5192]" : "border-[#D5D7DA]"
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
                                className={`mt-[15px] text-xs leading-4 xl:mt-1.5 xl:text-base xl:leading-6 xl:whitespace-nowrap ${
                                    isActive ? "text-[#181D27] xl:text-[#1A5192]" : "text-[#181D27] xl:text-[#181D27]/70"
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
