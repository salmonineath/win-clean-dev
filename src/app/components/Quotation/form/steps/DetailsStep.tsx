import { useState, type ChangeEvent, type InputHTMLAttributes } from "react";
import { PREFERRED_CONTACTS, type QuotationData } from "../data";
import PillGroup from "../fields/PillGroup";
import RequiredMark from "../fields/RequiredMark";
import { DETAILS_FIELD_IDS, type DetailsErrors, type DetailsField } from "../validation";
import StepHeading from "./StepHeading";

type DetailsStepProps = {
    data: QuotationData;
    onChange: (patch: Partial<QuotationData>) => void;
    /** Current validation result for the required fields. */
    errors: DetailsErrors;
    /** True after the user pressed Next, so every error shows, not just touched fields. */
    showAllErrors: boolean;
};

const fieldClass =
    "w-full rounded-[10px] border bg-transparent px-4 text-sm text-[#181D27] outline-none placeholder:text-[#181D27]/40";

// Error styling is not in the design; red follows the same Untitled UI palette as #181D27 / #D5D7DA.
const ERROR_COLOR = "#D92D20";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
    id: string;
    label: string;
    error?: string;
};

const TextField = ({ id, label, error, ...inputProps }: TextFieldProps) => {
    const errorId = `${id}-error`;

    return (
        <div>
            <label htmlFor={id} className="mb-1 block text-sm leading-5 text-[#181D27]">
                {label}
                <RequiredMark />
            </label>
            <input
                id={id}
                required
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                {...inputProps}
                className={`h-[52px] ${fieldClass} ${
                    error ? "border-[#D92D20]" : "border-[#D5D7DA] focus-visible:border-[#2565B3]"
                }`}
            />
            {error && (
                <p id={errorId} className="mt-1.5 text-sm leading-5" style={{ color: ERROR_COLOR }}>
                    {error}
                </p>
            )}
        </div>
    );
};

const DetailsStep = ({ data, onChange, errors, showAllErrors }: DetailsStepProps) => {
    const [touched, setTouched] = useState<Partial<Record<DetailsField, boolean>>>({});

    /** Props shared by the four required inputs: value, change, blur and visible error. */
    const fieldProps = (field: DetailsField) => ({
        id: DETAILS_FIELD_IDS[field],
        value: data[field],
        onChange: (e: ChangeEvent<HTMLInputElement>) => onChange({ [field]: e.target.value }),
        onBlur: () => setTouched((prev) => ({ ...prev, [field]: true })),
        error: showAllErrors || touched[field] ? errors[field] : undefined,
    });

    return (
        <div>
            <StepHeading title="Your details" description="Tell us about your details" />

            {/* Mobile order: Full name, Email, Phone, Company. Desktop: two columns. */}
            <div className="mt-[18px] grid gap-y-[21.5px] xl:mt-0 xl:max-w-[821px] xl:grid-cols-2 xl:gap-x-4">
                <TextField
                    {...fieldProps("fullName")}
                    label="Full name"
                    autoComplete="name"
                    placeholder="e.g. Mekong Kia"
                />
                <div className="order-last xl:order-none">
                    <TextField
                        {...fieldProps("company")}
                        label="Company"
                        autoComplete="organization"
                        placeholder="e.g. Mekong Tower Management"
                    />
                </div>
                <TextField
                    {...fieldProps("email")}
                    label="Email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                />
                <TextField
                    {...fieldProps("phone")}
                    label="Phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+855 00 000 000"
                />
            </div>

            <PillGroup
                className="mt-[22px]"
                name="preferredContact"
                label="Preferred contact (optional)"
                labelId="preferred-contact-label"
                options={PREFERRED_CONTACTS}
                value={data.preferredContact}
                onChange={(preferredContact) => onChange({ preferredContact })}
                pillWidth={263}
            />

            <div className="mt-[21.5px] xl:max-w-[821px]">
                <label htmlFor="additional-info" className="mb-1 block text-sm leading-5 text-[#181D27]">
                    Additional information (optional)
                </label>
                <textarea
                    id="additional-info"
                    placeholder="Share approximate floor area, location in Phnom Penh, or preferred schedule."
                    value={data.additionalInfo}
                    onChange={(e) => onChange({ additionalInfo: e.target.value })}
                    className={`block h-[120px] resize-none xl:h-[187px] border-[#D5D7DA] pt-2 leading-5 focus-visible:border-[#2565B3] ${fieldClass}`}
                />
            </div>
        </div>
    );
};

export default DetailsStep;
