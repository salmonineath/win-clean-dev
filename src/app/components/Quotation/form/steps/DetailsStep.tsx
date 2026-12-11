import type { InputHTMLAttributes } from "react";
import { PREFERRED_CONTACTS, type QuotationData } from "../data";
import PillGroup from "../fields/PillGroup";
import StepHeading from "./StepHeading";

type DetailsStepProps = {
    data: QuotationData;
    onChange: (patch: Partial<QuotationData>) => void;
};

const fieldClass =
    "w-full rounded-[10px] border border-[#D5D7DA] bg-transparent px-4 text-sm text-[#181D27] outline-none placeholder:text-[#181D27]/40 focus-visible:border-[#2565B3]";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & { id: string; label: string };

const TextField = ({ id, label, ...inputProps }: TextFieldProps) => (
    <div>
        <label htmlFor={id} className="mb-1 block text-sm leading-5 text-[#181D27]">
            {label}
        </label>
        <input id={id} {...inputProps} className={`h-[52px] ${fieldClass}`} />
    </div>
);

const DetailsStep = ({ data, onChange }: DetailsStepProps) => {
    return (
        <div>
            <StepHeading title="Your details" description="Tell us about your details" />

            <div className="mt-[22px] grid grid-cols-2 gap-x-6 gap-y-[21.5px]">
                <TextField
                    id="full-name"
                    label="Full name"
                    autoComplete="name"
                    placeholder="e.g. Mekong Kia"
                    value={data.fullName}
                    onChange={(e) => onChange({ fullName: e.target.value })}
                />
                <TextField
                    id="company"
                    label="Company"
                    autoComplete="organization"
                    placeholder="e.g. Mekong Tower Management"
                    value={data.company}
                    onChange={(e) => onChange({ company: e.target.value })}
                />
                <TextField
                    id="email"
                    label="Email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={data.email}
                    onChange={(e) => onChange({ email: e.target.value })}
                />
                <TextField
                    id="phone"
                    label="Phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+855 00 000 000"
                    value={data.phone}
                    onChange={(e) => onChange({ phone: e.target.value })}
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
                pillWidth={267}
            />

            <div className="mt-[21.5px]">
                <label htmlFor="additional-info" className="mb-1 block text-sm leading-5 text-[#181D27]">
                    Additional information (optional)
                </label>
                <textarea
                    id="additional-info"
                    placeholder="Share approximate floor area, location in Phnom Penh, or preferred schedule."
                    value={data.additionalInfo}
                    onChange={(e) => onChange({ additionalInfo: e.target.value })}
                    className={`block h-[204px] resize-none pt-2 leading-5 ${fieldClass}`}
                />
            </div>
        </div>
    );
};

export default DetailsStep;
