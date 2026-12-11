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
    <div className="pb-[7px] xl:pb-[18px]">
        <dt className="text-base leading-6 text-[#181D27]/70 xl:text-xl xl:leading-[30px]">{label}</dt>
        {/* Mobile shows each answer on one line, cut off with "..." when too long. */}
        <dd className="mt-[7px] truncate text-xl leading-[30px] text-[#181D27] xl:mt-[10px] xl:overflow-visible xl:text-2xl xl:leading-8 xl:break-words xl:whitespace-normal">
            {value || EMPTY_VALUE}
        </dd>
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
    <section className="rounded-2xl border border-[#D5D7DA] p-6 pb-[17px] xl:pb-6">
        <div className="flex items-center justify-between xl:items-start">
            <h3 className="text-2xl leading-8 text-[#181D27] xl:text-[30px] xl:leading-[38px]">{title}</h3>
            {/* Mobile: blue pencil icon only. Desktop: pencil + "Edit". */}
            <button
                type="button"
                onClick={() => onEdit(step)}
                aria-label={`Edit ${title}`}
                className="flex items-center gap-2 text-lg text-[#2565B3] xl:h-12 xl:px-[22px] xl:text-[#181D27]"
            >
                <PencilIcon className="size-6 xl:size-5" />
                <span className="hidden xl:inline">Edit</span>
            </button>
        </div>

        <div className="mt-[22px] grid xl:mt-6 xl:grid-cols-2">
            <dl className="min-w-0">
                {left.map((field) => (
                    <ReviewField key={field.label} {...field} />
                ))}
            </dl>
            <dl className="relative mt-4 min-w-0 xl:mt-0 xl:pl-6">
                <span aria-hidden="true" className="absolute top-0 left-0 hidden h-[100px] w-px bg-[#D5D7DA] xl:block" />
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

            <div className="mt-5 flex flex-col gap-4 xl:mt-6 xl:gap-6">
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
