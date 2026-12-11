import {
    CONTRACT_TYPES,
    DESIRED_STARTS,
    PREFERRED_CONTACTS,
    PROPERTY_TYPES,
    SERVICES,
    labelOf,
    type QuotationData,
} from "../data";
import { PencilIcon } from "../icons";
import StepHeading from "./StepHeading";

type ReviewStepProps = {
    data: QuotationData;
    onEdit: (step: number) => void;
};

type Field = { label: string; value: string };

const EMPTY_VALUE = "—";

const ReviewField = ({ label, value }: Field) => (
    <div className="pb-[18px]">
        <dt className="text-xl leading-[30px] text-[#181D27]/70">{label}</dt>
        <dd className="mt-[10px] text-2xl leading-8 break-words text-[#181D27]">{value || EMPTY_VALUE}</dd>
    </div>
);

type ReviewCardProps = {
    title: string;
    step: number;
    left: Field[];
    right: Field[];
    onEdit: (step: number) => void;
};

const ReviewCard = ({ title, step, left, right, onEdit }: ReviewCardProps) => (
    <section className="rounded-2xl border border-[#D5D7DA] p-6">
        <div className="flex items-start justify-between">
            <h3 className="text-[30px] leading-[38px] text-[#181D27]">{title}</h3>
            <button
                type="button"
                onClick={() => onEdit(step)}
                aria-label={`Edit ${title}`}
                className="flex h-12 items-center gap-2 px-[22px] text-lg text-[#181D27]"
            >
                <PencilIcon className="size-5" />
                Edit
            </button>
        </div>

        <div className="mt-6 grid grid-cols-2">
            <dl>
                {left.map((field) => (
                    <ReviewField key={field.label} {...field} />
                ))}
            </dl>
            <dl className="relative pl-6">
                <span aria-hidden="true" className="absolute top-0 left-0 h-[100px] w-px bg-[#D5D7DA]" />
                {right.map((field) => (
                    <ReviewField key={field.label} {...field} />
                ))}
            </dl>
        </div>
    </section>
);

/** The design shows the district only ("Daun Penh"), not "Phnom Penh, Daun Penh". */
const shortLocation = (location: string | null) => location?.replace(/^Phnom Penh, /, "") ?? "";

const ReviewStep = ({ data, onEdit }: ReviewStepProps) => {
    const services = SERVICES.filter(({ value }) => data.services.includes(value))
        .map(({ label }) => label)
        .join(", ");

    return (
        <div>
            <StepHeading title="Review" description="Check your answers before you send your request." />

            <div className="mt-6 flex flex-col gap-6">
                <ReviewCard
                    title="Your property"
                    step={1}
                    onEdit={onEdit}
                    left={[
                        { label: "Property type", value: labelOf(PROPERTY_TYPES, data.propertyType) },
                        { label: "Number of floors", value: data.floors },
                    ]}
                    right={[
                        { label: "Property location", value: shortLocation(data.location) },
                        { label: "Approximate area (m2)", value: data.area },
                    ]}
                />
                <ReviewCard
                    title="Services"
                    step={2}
                    onEdit={onEdit}
                    left={[
                        { label: "Required services", value: services },
                        { label: "Desired start", value: labelOf(DESIRED_STARTS, data.desiredStart) },
                    ]}
                    right={[{ label: "Contract type", value: labelOf(CONTRACT_TYPES, data.contractType) }]}
                />
                <ReviewCard
                    title="Your details"
                    step={3}
                    onEdit={onEdit}
                    left={[
                        { label: "Full name", value: data.fullName },
                        { label: "Email", value: data.email },
                        {
                            label: "Preferred contact",
                            value: labelOf(PREFERRED_CONTACTS, data.preferredContact),
                        },
                    ]}
                    right={[
                        { label: "Company name", value: data.company },
                        { label: "Phone number", value: data.phone },
                        { label: "Additional information", value: data.additionalInfo },
                    ]}
                />
            </div>
        </div>
    );
};

export default ReviewStep;
