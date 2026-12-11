import { STEPS } from "./data";

type StepTabsProps = {
    currentStep: number;
    /** Furthest step the user has reached; tabs up to it can be revisited. */
    maxReachedStep: number;
    onSelect: (step: number) => void;
};

const StepTabs = ({ currentStep, maxReachedStep, onSelect }: StepTabsProps) => {
    return (
        <ol className="grid grid-cols-4">
            {STEPS.map(({ number, label }) => {
                const isActive = number <= currentStep;

                return (
                    <li key={number}>
                        <button
                            type="button"
                            onClick={() => onSelect(number)}
                            disabled={number > maxReachedStep}
                            aria-current={number === currentStep ? "step" : undefined}
                            className={`flex w-full flex-col items-start border-b-2 pb-6 text-left disabled:cursor-default ${
                                isActive ? "border-[#1A5192]" : "border-[#D5D7DA]"
                            }`}
                        >
                            <span
                                className={`flex size-8 items-center justify-center rounded-full text-base ${
                                    isActive ? "bg-[#1A5192] text-white" : "bg-[#F5F5F5] text-[#2565B3]"
                                }`}
                            >
                                {String(number).padStart(2, "0")}
                            </span>
                            <span className="mt-4 text-2xl leading-8 text-[#181D27]">{label}</span>
                        </button>
                    </li>
                );
            })}
        </ol>
    );
};

export default StepTabs;
