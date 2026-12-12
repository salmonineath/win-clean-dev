import { CONTRACT_TYPES, DESIRED_STARTS, SERVICES, type QuotationData } from "../data";
import PillGroup from "../fields/PillGroup";
import RequiredMark from "../fields/RequiredMark";
import { CheckIcon } from "../icons";
import StepHeading from "./StepHeading";

type ServicesStepProps = {
    data: QuotationData;
    onChange: (patch: Partial<QuotationData>) => void;
    /** True after the user tried to continue with a required answer missing. */
    showError: boolean;
};

const SERVICES_ERROR_ID = "required-services-error";

/*
 * The design only shows the unchecked checkbox. The checked state reuses the
 * step 1 selected radio: #2565B3 fill with a white check.
 */

const ServicesStep = ({ data, onChange, showError }: ServicesStepProps) => {
    // The error clears as soon as one service is ticked.
    const hasError = showError && data.services.length === 0;

    const toggleService = (value: string) =>
        onChange({
            services: data.services.includes(value)
                ? data.services.filter((service) => service !== value)
                : [...data.services, value],
        });

    return (
        <div>
            <StepHeading title="Services" description="Tell us about your Services details" />

            <p id="required-services-label" className="mt-[18px] text-sm leading-5 text-[#181D27] xl:mt-0">
                Required services
                <RequiredMark />
            </p>
            <div
                role="group"
                aria-labelledby="required-services-label"
                aria-describedby={hasError ? SERVICES_ERROR_ID : undefined}
                className="mt-[6px] grid gap-3 xl:grid-cols-3 xl:gap-4"
            >
                {SERVICES.map(({ value, label, description }) => {
                    const checked = data.services.includes(value);

                    return (
                        <label
                            key={value}
                            className={`flex cursor-pointer gap-4 rounded-2xl border bg-white p-6 xl:rounded-lg ${
                                hasError ? "border-[#D92D20]" : "border-[#D5D7DA] has-focus-visible:border-[#2565B3]"
                            }`}
                        >
                            <input
                                type="checkbox"
                                name="services"
                                value={value}
                                checked={checked}
                                onChange={() => toggleService(value)}
                                className="sr-only"
                            />
                            <span
                                aria-hidden="true"
                                className={`size-8 shrink-0 rounded-[4px] xl:size-6 ${
                                    checked ? "bg-[#2565B3] text-white" : "border border-[#D5D7DA] bg-white"
                                }`}
                            >
                                {checked && <CheckIcon className="size-8 xl:size-6" />}
                            </span>
                            <span className="min-w-0">
                                <span className="block text-xl leading-[30px] text-[#181D27] xl:text-base xl:leading-5">
                                    {label}
                                </span>
                                {/* Mobile: two lines. Desktop: the full description. */}
                                <span className="mt-[2px] block text-base leading-[30px] text-[#181D27]/70 max-xl:line-clamp-2 xl:mt-2 xl:text-sm xl:leading-4">
                                    {description}
                                </span>
                            </span>
                        </label>
                    );
                })}
            </div>
            {hasError && (
                <p id={SERVICES_ERROR_ID} role="alert" className="mt-1.5 text-sm leading-5 text-[#D92D20]">
                    Please choose at least one service.
                </p>
            )}

            <PillGroup
                className="mt-[18px] xl:mt-[22px]"
                name="contractType"
                label="Contract type"
                labelId="contract-type-label"
                options={CONTRACT_TYPES}
                value={data.contractType}
                onChange={(contractType) => onChange({ contractType })}
                required
                error={showError && !data.contractType ? "Please choose a contract type." : undefined}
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
                pillWidth={263}
                mobileMaxWidth={320}
            />
        </div>
    );
};

export default ServicesStep;
