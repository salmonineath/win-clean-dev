import { CONTRACT_TYPES, DESIRED_STARTS, SERVICES, type Option, type QuotationData } from "../data";
import { CheckIcon } from "../icons";
import StepHeading from "./StepHeading";

type ServicesStepProps = {
    data: QuotationData;
    onChange: (patch: Partial<QuotationData>) => void;
};

/*
 * The design only shows the unselected checkbox and radio. The checked states reuse
 * the step 1 selected radio: #2565B3 fill with a white check.
 */

type PillGroupProps = {
    name: string;
    label: string;
    labelId: string;
    options: Option[];
    value: string | null;
    onChange: (value: string) => void;
    pillWidth: number;
    className?: string;
};

const PillGroup = ({ name, label, labelId, options, value, onChange, pillWidth, className }: PillGroupProps) => (
    <div className={className}>
        <p id={labelId} className="text-sm leading-5 text-[#181D27]">
            {label}
        </p>
        <div
            role="radiogroup"
            aria-labelledby={labelId}
            className="mt-[6px] grid gap-[10px]"
            style={{ gridTemplateColumns: `repeat(${options.length}, ${pillWidth}px)` }}
        >
            {options.map((option) => {
                const checked = value === option.value;

                return (
                    <label
                        key={option.value}
                        className="flex h-12 cursor-pointer items-center gap-3 rounded-lg border border-[#D5D7DA] pl-[15px] text-sm text-[#181D27] has-focus-visible:border-[#2565B3]"
                    >
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={checked}
                            onChange={() => onChange(option.value)}
                            className="sr-only"
                        />
                        <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center">
                            <span
                                className={`size-5 rounded-full ${
                                    checked ? "bg-[#2565B3] text-white" : "border-[1.5px] border-[#D5D7DA]"
                                }`}
                            >
                                {checked && <CheckIcon className="size-5" />}
                            </span>
                        </span>
                        {option.label}
                    </label>
                );
            })}
        </div>
    </div>
);

const ServicesStep = ({ data, onChange }: ServicesStepProps) => {
    const toggleService = (value: string) =>
        onChange({
            services: data.services.includes(value)
                ? data.services.filter((service) => service !== value)
                : [...data.services, value],
        });

    return (
        <div>
            <StepHeading title="Services" description="Tell us about your Services details" />

            <p id="required-services-label" className="mt-[22px] text-sm leading-5 text-[#181D27]">
                Required services
            </p>
            <div
                role="group"
                aria-labelledby="required-services-label"
                className="mt-[6px] grid grid-cols-[552fr_560fr] gap-[10px] pr-[6px]"
            >
                {SERVICES.map(({ value, label, description }) => {
                    const checked = data.services.includes(value);

                    return (
                        <label
                            key={value}
                            className="flex cursor-pointer gap-4 rounded-2xl border border-[#D5D7DA] bg-white p-6 has-focus-visible:border-[#2565B3]"
                        >
                            <input
                                type="checkbox"
                                value={value}
                                checked={checked}
                                onChange={() => toggleService(value)}
                                className="sr-only"
                            />
                            <span
                                aria-hidden="true"
                                className={`size-6 shrink-0 rounded-[5.4px] ${
                                    checked
                                        ? "bg-[#2565B3] text-white"
                                        : "border-[1.35px] border-[#D5D7DA]/70 bg-white"
                                }`}
                            >
                                {checked && <CheckIcon className="size-6" />}
                            </span>
                            <span className="min-w-0">
                                <span className="block text-2xl leading-8 text-[#181D27]">{label}</span>
                                <span className="mt-[7px] line-clamp-2 text-xl leading-[30px] text-[#181D27]/70">
                                    {description}
                                </span>
                            </span>
                        </label>
                    );
                })}
            </div>

            <PillGroup
                className="mt-[22px]"
                name="contractType"
                label="Contract type"
                labelId="contract-type-label"
                options={CONTRACT_TYPES}
                value={data.contractType}
                onChange={(contractType) => onChange({ contractType })}
                pillWidth={268}
            />

            <PillGroup
                className="mt-[21.5px]"
                name="desiredStart"
                label="Desired start (optional)"
                labelId="desired-start-label"
                options={DESIRED_STARTS}
                value={data.desiredStart}
                onChange={(desiredStart) => onChange({ desiredStart })}
                pillWidth={267}
            />
        </div>
    );
};

export default ServicesStep;
