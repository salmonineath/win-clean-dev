import type { ReactNode } from "react";
import { PROPERTY_TYPES, type QuotationData } from "../data";
import LocationSelect from "../fields/LocationSelect";
import { CheckIcon } from "../icons";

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
            <h2 className="text-2xl leading-8 text-[#181D27]">Your property</h2>
            <p className="mt-[2px] text-xl leading-8 text-[#181D27]/70">
                Tell us about your property details
            </p>

            <p id="property-type-label" className="mt-[22px] text-sm leading-5 text-[#181D27]">
                Property type
            </p>
            <div
                role="radiogroup"
                aria-labelledby="property-type-label"
                className="mt-[6px] grid grid-cols-5 gap-[10px]"
            >
                {PROPERTY_TYPES.map(({ value, label, icon: Icon }) => {
                    const checked = data.propertyType === value;

                    return (
                        <label
                            key={value}
                            className="relative h-[210px] cursor-pointer rounded-2xl border border-[#D5D7DA] p-6 has-focus-visible:border-[#2565B3]"
                        >
                            <input
                                type="radio"
                                name="propertyType"
                                value={value}
                                checked={checked}
                                onChange={() => onChange({ propertyType: value })}
                                className="sr-only"
                            />
                            <Icon className="size-12 text-[#2565B3]" />
                            <span className="mt-[21.5px] block text-xl leading-[30px] text-[#181D27]/70">
                                {label}
                            </span>
                            <span
                                aria-hidden="true"
                                className={`absolute top-[26.7px] right-[26.7px] size-[27px] rounded-full ${
                                    checked ? "bg-[#2565B3] text-white" : "border-2 border-[#D5D7DA]"
                                }`}
                            >
                                {checked && <CheckIcon className="size-[27px]" />}
                            </span>
                        </label>
                    );
                })}
            </div>

            <div className="mt-[46px] grid grid-cols-[445fr_317.5fr_317.5fr] gap-6">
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
