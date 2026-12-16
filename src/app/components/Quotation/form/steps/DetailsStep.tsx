import { useState, type ChangeEvent, type InputHTMLAttributes } from "react";
import { useContactText } from "../../useContactText";
import { PREFERRED_CONTACTS, type QuotationData } from "../data";
import PillGroup from "../fields/PillGroup";
import RequiredMark from "../fields/RequiredMark";
import { DETAILS_FIELD_IDS, type DetailsErrors, type DetailsField } from "../validation";

type DetailsStepProps = {
    data: QuotationData;
    onChange: (patch: Partial<QuotationData>) => void;
    /** Current validation result for the required fields. */
    errors: DetailsErrors;
    /** True after the user pressed Next, so every error shows, not just touched fields. */
    showAllErrors: boolean;
};

const fieldClass =
    "w-full rounded-[10px] border bg-transparent px-4 text-sm text-[#181D27] outline-none placeholder:text-[#181D27]/40 xl:rounded-lg";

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
                className={`h-10 ${fieldClass} ${
                    error ? "border-[#D92D20]" : "border-[#D5D7DA] focus-visible:border-[#2565B3]"
                }`}
            />
            {error && (
                <p id={errorId} className="field-error mt-1.5 text-sm leading-5" style={{ color: ERROR_COLOR }}>
                    {error}
                </p>
            )}
        </div>
    );
};

const DetailsStep = ({ data, onChange, errors, showAllErrors }: DetailsStepProps) => {
    const { t, tKey } = useContactText();
    const [touched, setTouched] = useState<Partial<Record<DetailsField, boolean>>>({});

    /** Props shared by the four required inputs: value, change, blur and visible error. */
    const fieldProps = (field: DetailsField) => {
        const error = errors[field];
        return {
            id: DETAILS_FIELD_IDS[field],
            value: data[field],
            onChange: (e: ChangeEvent<HTMLInputElement>) => onChange({ [field]: e.target.value }),
            // Wait for the tap that moved focus to finish before showing the
            // error: shown at once it pushes "Next" down under the finger and the
            // tap is lost on phones and tablets (WC-02).
            onBlur: () => window.setTimeout(() => setTouched((prev) => ({ ...prev, [field]: true }))),
            error: error && (showAllErrors || touched[field]) ? t(`form.errors.${error}`) : undefined,
        };
    };

    return (
        <div>
            {/* Mobile order: Full name, Email, Phone, Company. Desktop: two columns. */}
            <div className="grid gap-y-2.5 xl:grid-cols-2 xl:gap-x-4 xl:gap-y-[21.5px]">
                <TextField
                    {...fieldProps("fullName")}
                    label={t("form.details.fullName")}
                    autoComplete="name"
                    placeholder={t("form.details.fullNamePlaceholder")}
                />
                <div className="order-last xl:order-none">
                    <TextField
                        {...fieldProps("company")}
                        label={t("form.details.company")}
                        autoComplete="organization"
                        placeholder={t("form.details.companyPlaceholder")}
                    />
                </div>
                <TextField
                    {...fieldProps("email")}
                    label={t("form.details.email")}
                    type="email"
                    autoComplete="email"
                    placeholder={t("form.details.emailPlaceholder")}
                />
                <TextField
                    {...fieldProps("phone")}
                    label={t("form.details.phone")}
                    type="tel"
                    autoComplete="tel"
                    placeholder={t("form.details.phonePlaceholder")}
                />
            </div>

            <PillGroup
                className="mt-[22px]"
                name="preferredContact"
                label={t("form.details.preferredContact")}
                labelId="preferred-contact-label"
                options={PREFERRED_CONTACTS.map(({ value }) => ({
                    value,
                    label: tKey(`options.preferredContact.${value}`),
                }))}
                value={data.preferredContact}
                onChange={(preferredContact) => onChange({ preferredContact })}
                pillWidth={263}
            />

            <div className="mt-[21.5px]">
                <label htmlFor="additional-info" className="mb-1 block text-sm leading-5 text-[#181D27]">
                    {t("form.details.additionalInfo")}
                </label>
                <textarea
                    id="additional-info"
                    placeholder={t("form.details.additionalInfoPlaceholder")}
                    value={data.additionalInfo}
                    onChange={(e) => onChange({ additionalInfo: e.target.value })}
                    className={`block h-[120px] resize-none xl:h-[89px] border-[#D5D7DA] pt-2 leading-5 focus-visible:border-[#2565B3] ${fieldClass}`}
                />
            </div>
        </div>
    );
};

export default DetailsStep;
