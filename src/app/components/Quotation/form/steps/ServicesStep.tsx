import { useContactText } from "../../useContactText";
import { CONTRACT_TYPES, DESIRED_STARTS, SERVICES, type QuotationData } from "../data";
import PillGroup from "../fields/PillGroup";
import RequiredMark from "../fields/RequiredMark";
import { CheckIcon } from "../icons";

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
    const { t, tKey } = useContactText();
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
            <p id="required-services-label" className="text-sm leading-5 text-[#181D27]">
                {t("form.services.required")}
                <RequiredMark />
            </p>
            <div
                role="group"
                aria-labelledby="required-services-label"
                aria-describedby={hasError ? SERVICES_ERROR_ID : undefined}
                className="mt-[6px] grid gap-3 xl:grid-cols-3 xl:gap-4"
            >
                {SERVICES.map(({ value }) => {
                    const checked = data.services.includes(value);

                    return (
                        <label
                            key={value}
                            className={`flex cursor-pointer gap-2 rounded-lg border bg-white p-3 xl:gap-4 xl:p-6 ${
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
                                className={`size-6 shrink-0 rounded-[4px] ${
                                    checked ? "bg-[#2565B3] text-white" : "border border-[#D5D7DA] bg-white"
                                }`}
                            >
                                {checked && <CheckIcon className="size-6" />}
                            </span>
                            <span className="min-w-0">
                                <span className="block text-sm leading-4 text-[#181D27] xl:text-base xl:leading-5">
                                    {tKey(`options.services.${value}.label`)}
                                </span>
                                {/* Mobile: two lines, cut off with "...". Desktop: the full description. */}
                                <span className="mt-2 block text-sm leading-4 text-[#181D27]/70 max-xl:line-clamp-2">
                                    {tKey(`options.services.${value}.description`)}
                                </span>
                            </span>
                        </label>
                    );
                })}
            </div>
            {hasError && (
                <p id={SERVICES_ERROR_ID} role="alert" className="field-error mt-1.5 text-sm leading-5 text-[#D92D20]">
                    {t("form.errors.servicesRequired")}
                </p>
            )}

            <PillGroup
                className="mt-2.5 xl:mt-[22px]"
                name="contractType"
                label={t("form.services.contractType")}
                labelId="contract-type-label"
                options={CONTRACT_TYPES.map(({ value }) => ({ value, label: tKey(`options.contractType.${value}`) }))}
                value={data.contractType}
                onChange={(contractType) => onChange({ contractType })}
                required
                error={showError && !data.contractType ? t("form.errors.contractTypeRequired") : undefined}
                pillWidth={268}
                mobileMaxWidth={320}
            />

            <PillGroup
                className="mt-[21.5px]"
                name="desiredStart"
                label={t("form.services.desiredStart")}
                labelId="desired-start-label"
                options={DESIRED_STARTS.map(({ value }) => ({ value, label: tKey(`options.desiredStart.${value}`) }))}
                value={data.desiredStart}
                onChange={(desiredStart) => onChange({ desiredStart })}
                pillWidth={263}
                mobileMaxWidth={320}
            />
        </div>
    );
};

export default ServicesStep;
