import { useState, type ChangeEvent, type ReactNode } from "react";
import { useContactText } from "../../useContactText";
import { PROPERTY_TYPES, type QuotationData } from "../data";
import LocationSelect from "../fields/LocationSelect";
import RequiredMark from "../fields/RequiredMark";
import { CheckIcon } from "../icons";
import { PROPERTY_FIELD_IDS, type PropertyErrors, type PropertyField } from "../validation";

type PropertyStepProps = {
    data: QuotationData;
    onChange: (patch: Partial<QuotationData>) => void;
    /** Current validation result for location, floors and area. */
    errors: PropertyErrors;
    /** True after the user pressed Next, so every error shows, not just touched fields. */
    showAllErrors: boolean;
};

const FieldLabel = ({ htmlFor, children }: { htmlFor: string; children: ReactNode }) => (
    <label htmlFor={htmlFor} className="mb-[6px] block text-sm leading-5 text-[#181D27]">
        {children}
    </label>
);

/** Red message under a field. Error styling is not in the design (same red as step 3). */
const FieldError = ({ field, message }: { field: PropertyField; message?: string }) =>
    message ? (
        <p id={`${PROPERTY_FIELD_IDS[field]}-error`} className="field-error mt-1.5 text-sm leading-5 text-[#D92D20]">
            {message}
        </p>
    ) : null;

const inputClass =
    "h-10 w-full rounded-lg border bg-transparent px-4 text-xs text-[#181D27] outline-none placeholder:text-[#181D27]/40 xl:text-sm";

const PropertyStep = ({ data, onChange, errors, showAllErrors }: PropertyStepProps) => {
    const { t, tKey } = useContactText();
    const [touched, setTouched] = useState<Partial<Record<PropertyField, boolean>>>({});

    /** Errors show once a field is left (or picked), or after Next is pressed. */
    const visibleError = (field: PropertyField) => {
        const error = errors[field];
        return error && (showAllErrors || touched[field]) ? t(`form.errors.${error}`) : undefined;
    };

    /** Props shared by the floors and area inputs. */
    const textFieldProps = (field: "floors" | "area") => {
        const error = visibleError(field);
        return {
            id: PROPERTY_FIELD_IDS[field],
            value: data[field],
            onChange: (e: ChangeEvent<HTMLInputElement>) => onChange({ [field]: e.target.value }),
            // Wait for the tap that moved focus to finish before showing the
            // error: shown at once it pushes "Next" down under the finger and the
            // tap is lost on phones and tablets (WC-02).
            onBlur: () => window.setTimeout(() => setTouched((prev) => ({ ...prev, [field]: true }))),
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${PROPERTY_FIELD_IDS[field]}-error` : undefined,
            className: `${inputClass} ${
                error ? "border-[#D92D20]" : "border-[#D5D7DA] focus-visible:border-[#2565B3]"
            }`,
        };
    };

    return (
        <div>
            <p id="property-type-label" className="text-sm leading-5 text-[#181D27]">
                {t("form.property.type")}
                <RequiredMark />
            </p>
            {/* Mobile: one row per type (icon, label, radio). Desktop: five cards side by side. */}
            <div
                role="radiogroup"
                aria-labelledby="property-type-label"
                aria-required="true"
                className="mt-[6px] grid gap-2 xl:grid-cols-5 xl:gap-4"
            >
                {PROPERTY_TYPES.map(({ value, icon: Icon }) => {
                    const checked = data.propertyType === value;

                    return (
                        <label
                            key={value}
                            className="relative flex min-h-[58px] cursor-pointer items-center gap-4 rounded-lg border border-[#D5D7DA] py-2 pr-[14px] pl-3 has-focus-visible:border-[#2565B3] xl:block xl:h-[90px] xl:p-4 xl:has-checked:border-[#2565B3]"
                        >
                            <input
                                type="radio"
                                name="propertyType"
                                value={value}
                                checked={checked}
                                onChange={() => onChange({ propertyType: value })}
                                className="sr-only"
                            />
                            <Icon className="size-[21.33px] shrink-0 text-[#2565B3]" />
                            {/* Mobile: wraps. Desktop: one line, cut off with "..." ("Condominium or resident..."). */}
                            <span className="block flex-1 text-sm leading-4 text-[#181D27]/70 xl:mt-4 xl:truncate xl:leading-5">
                                {tKey(`options.propertyType.${value}`)}
                            </span>
                            {/* Desktop: 24px empty circle; the selected one is a 27px filled circle on the same centre, as designed. */}
                            <span
                                aria-hidden="true"
                                className={`size-[21.5px] shrink-0 rounded-full xl:absolute ${
                                    checked
                                        ? "bg-[#2565B3] text-white xl:top-[14.5px] xl:right-[14.5px] xl:size-[27px]"
                                        : "border-[1.625px] border-[#D5D7DA] xl:top-4 xl:right-4 xl:size-6 xl:border-2"
                                }`}
                            >
                                {checked && <CheckIcon className="size-[21.5px] xl:size-[27px]" />}
                            </span>
                        </label>
                    );
                })}
            </div>

            <div className="mt-[9.5px] grid items-start gap-1.5 xl:mt-[22px] xl:grid-cols-[445fr_325.5fr_325.5fr] xl:gap-4">
                <div>
                    <FieldLabel htmlFor={PROPERTY_FIELD_IDS.location}>
                        {t("form.property.location")}
                        <RequiredMark />
                    </FieldLabel>
                    <LocationSelect
                        id={PROPERTY_FIELD_IDS.location}
                        value={data.location}
                        onChange={(location) => onChange({ location })}
                        error={visibleError("location")}
                    />
                    <FieldError field="location" message={visibleError("location")} />
                </div>
                <div>
                    <FieldLabel htmlFor={PROPERTY_FIELD_IDS.floors}>{t("form.property.floors")}</FieldLabel>
                    <input
                        {...textFieldProps("floors")}
                        type="text"
                        inputMode="numeric"
                        placeholder={t("form.property.floorsPlaceholder")}
                    />
                    <FieldError field="floors" message={visibleError("floors")} />
                </div>
                <div>
                    <FieldLabel htmlFor={PROPERTY_FIELD_IDS.area}>{t("form.property.area")}</FieldLabel>
                    <input
                        {...textFieldProps("area")}
                        type="text"
                        inputMode="decimal"
                        placeholder={t("form.property.areaPlaceholder")}
                    />
                    <FieldError field="area" message={visibleError("area")} />
                </div>
            </div>
        </div>
    );
};

export default PropertyStep;
