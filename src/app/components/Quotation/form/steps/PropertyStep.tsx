import type { ReactNode } from "react";
import { PROPERTY_TYPES, type QuotationData } from "../data";
import LocationSelect from "../fields/LocationSelect";
import { CheckIcon } from "../icons";
import StepHeading from "./StepHeading";

type PropertyStepProps = {
    data: QuotationData;
    onChange: (patch: Partial<QuotationData>) => void;
};

const FieldLabel = ({ htmlFor, children }: { htmlFor: string; children: ReactNode }) => (
    <label htmlFor={htmlFor} className="mb-[6px] block text-sm leading-5 text-[#181D27]">
        {children}
    </label>
);

const inputClass =
    "h-[52px] w-full rounded-[10px] border border-[#D5D7DA] bg-transparent px-4 text-base text-[#181D27] outline-none placeholder:text-[#181D27]/40 focus-visible:border-[#2565B3]";

const PropertyStep = ({ data, onChange }: PropertyStepProps) => {
    return (
        <div>
            <StepHeading title="Your property" description="Tell us about your property details" />

            <p id="property-type-label" className="mt-[18px] text-sm leading-5 text-[#181D27] xl:mt-[22px]">
                Property type
            </p>
            {/* Mobile: one row per type (icon, label, radio). Desktop: five tall cards side by side. */}
            <div
                role="radiogroup"
                aria-labelledby="property-type-label"
                className="mt-[6px] grid gap-2 xl:grid-cols-5 xl:gap-[10px]"
            >
                {PROPERTY_TYPES.map(({ value, label, icon: Icon }) => {
                    const checked = data.propertyType === value;

                    return (
                        <label
                            key={value}
                            className="relative flex min-h-[58px] cursor-pointer items-center gap-4 rounded-2xl border border-[#D5D7DA] py-2 pr-[14px] pl-3 has-focus-visible:border-[#2565B3] xl:block xl:h-[210px] xl:p-6"
                        >
                            <input
                                type="radio"
                                name="propertyType"
                                value={value}
                                checked={checked}
                                onChange={() => onChange({ propertyType: value })}
                                className="sr-only"
                            />
                            <Icon className="size-8 shrink-0 text-[#2565B3] xl:size-12" />
                            <span className="block flex-1 text-xl leading-[30px] text-[#181D27]/70 xl:mt-[21.5px]">
                                {label}
                            </span>
                            <span
                                aria-hidden="true"
                                className={`size-[21.5px] shrink-0 rounded-full xl:absolute xl:top-[26.7px] xl:right-[26.7px] xl:size-[27px] ${
                                    checked
                                        ? "bg-[#2565B3] text-white"
                                        : "border-[1.625px] border-[#D5D7DA] xl:border-2"
                                }`}
                            >
                                {checked && <CheckIcon className="size-[21.5px] xl:size-[27px]" />}
                            </span>
                        </label>
                    );
                })}
            </div>

            <div className="mt-[18px] grid gap-[13.5px] xl:mt-[46px] xl:grid-cols-[445fr_317.5fr_317.5fr] xl:gap-6">
                <div>
                    <FieldLabel htmlFor="property-location">Property location</FieldLabel>
                    <LocationSelect
                        id="property-location"
                        value={data.location}
                        onChange={(location) => onChange({ location })}
                    />
                </div>
                <div>
                    <FieldLabel htmlFor="number-of-floors">Number of floors</FieldLabel>
                    <input
                        id="number-of-floors"
                        type="text"
                        inputMode="numeric"
                        placeholder="e.g. 1, 2..."
                        value={data.floors}
                        onChange={(e) => onChange({ floors: e.target.value })}
                        className={inputClass}
                    />
                </div>
                <div>
                    <FieldLabel htmlFor="approximate-area">Approximate area (m2)</FieldLabel>
                    <input
                        id="approximate-area"
                        type="text"
                        inputMode="decimal"
                        placeholder="e.g. 200 m"
                        value={data.area}
                        onChange={(e) => onChange({ area: e.target.value })}
                        className={inputClass}
                    />
                </div>
            </div>
        </div>
    );
};

export default PropertyStep;
