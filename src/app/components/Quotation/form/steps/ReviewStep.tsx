import {
    AREA_LABEL,
    CONTRACT_TYPES,
    DESIRED_STARTS,
    PREFERRED_CONTACTS,
    PROPERTY_TYPES,
    SERVICES,
    formatArea,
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
    <div className="pb-[7px]">
        <dt className="text-base leading-6 text-[#181D27]/70">{label}</dt>
        {/* Mobile shows each answer on one line, cut off with "..." when too long. */}
        <dd className="mt-[7px] truncate text-xl leading-[30px] text-[#181D27] xl:overflow-visible xl:break-words xl:whitespace-normal">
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
    <section className="rounded-2xl border border-[#D5D7DA] p-6 pb-[17px] xl:pb-[6.5px]">
        <div className="flex items-center justify-between">
            <h3 className="text-2xl leading-8 text-[#181D27] xl:leading-6">{title}</h3>
            {/* Mobile: blue pencil icon only. Desktop: pencil + "Edit". */}
            <button
                type="button"
                onClick={() => onEdit(step)}
                aria-label={`Edit ${title}`}
                className="flex items-center gap-2 text-lg text-[#2565B3] xl:px-[22px] xl:leading-6 xl:text-[#181D27]"
            >
                <PencilIcon className="size-6 xl:size-5" />
                <span className="hidden xl:inline">Edit</span>
            </button>
        </div>

        {/* Desktop: the right column and the divider are centred vertically against the left column. */}
        <div className="mt-[22px] grid xl:grid-cols-2 xl:items-center">
            <dl className="min-w-0">
                {left.map((field) => (
                    <ReviewField key={field.label} {...field} />
                ))}
            </dl>
            <dl className="relative mt-4 min-w-0 xl:mt-0 xl:pl-6">
                <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-0 hidden h-[100px] w-px -translate-y-1/2 bg-[#D5D7DA] xl:block"
                />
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

            <div className="mt-5 flex flex-col gap-4 xl:mt-0 xl:gap-3">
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
                        { label: AREA_LABEL, value: formatArea(data.area) },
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
