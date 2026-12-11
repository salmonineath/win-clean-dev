import { CONTRACT_TYPES, DESIRED_STARTS, SERVICES, type QuotationData } from "../data";
import PillGroup from "../fields/PillGroup";
import { CheckIcon } from "../icons";
import StepHeading from "./StepHeading";

type ServicesStepProps = {
    data: QuotationData;
    onChange: (patch: Partial<QuotationData>) => void;
};

/*
 * The design only shows the unchecked checkbox. The checked state reuses the
 * step 1 selected radio: #2565B3 fill with a white check.
 */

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

            <p id="required-services-label" className="mt-[18px] text-sm leading-5 text-[#181D27] xl:mt-[22px]">
                Required services
            </p>
            <div
                role="group"
                aria-labelledby="required-services-label"
                className="mt-[6px] grid gap-3 xl:grid-cols-[552fr_560fr] xl:gap-[10px] xl:pr-[6px]"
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
                                className={`size-8 shrink-0 rounded-[4px] xl:size-6 xl:rounded-[5.4px] ${
                                    checked
                                        ? "bg-[#2565B3] text-white"
                                        : "border border-[#D5D7DA] bg-white xl:border-[1.35px] xl:border-[#D5D7DA]/70"
                                }`}
                            >
                                {checked && <CheckIcon className="size-8 xl:size-6" />}
                            </span>
                            <span className="min-w-0">
                                <span className="block text-xl leading-[30px] text-[#181D27] xl:text-2xl xl:leading-8">
                                    {label}
                                </span>
                                <span className="mt-[2px] line-clamp-2 text-base leading-[30px] text-[#181D27]/70 xl:mt-[7px] xl:text-xl">
                                    {description}
                                </span>
                            </span>
                        </label>
                    );
                })}
            </div>

            <PillGroup
                className="mt-[18px] xl:mt-[22px]"
                name="contractType"
                label="Contract type"
                labelId="contract-type-label"
                options={CONTRACT_TYPES}
                value={data.contractType}
                onChange={(contractType) => onChange({ contractType })}
                pillWidth={268}
                mobileMaxWidth={320}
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
                mobileMaxWidth={320}
            />
        </div>
    );
};

export default ServicesStep;
