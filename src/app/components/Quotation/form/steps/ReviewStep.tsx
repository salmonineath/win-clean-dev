import type { CSSProperties } from "react";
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

type ReviewStepProps = {
    data: QuotationData;
    /** Leave out for a read-only summary (no Edit buttons), e.g. the printed copy. */
    onEdit?: (step: number) => void;
};

type Field = { label: string; value: string };

const EMPTY_VALUE = "—";

const ReviewField = ({ label, value }: Field) => (
    <div className="min-w-0 xl:pr-3">
        <dt className="text-sm leading-4 text-[#181D27]/70 xl:text-base xl:leading-6">{label}</dt>
        <dd className="text-sm leading-4 break-words text-[#181D27] xl:mt-1 xl:text-base xl:leading-6">
            {value || EMPTY_VALUE}
        </dd>
    </div>
);

type ReviewCardProps = {
    title: string;
    step: number;
    left: Field[];
    right: Field[];
    onEdit?: (step: number) => void;
};

const ReviewCard = ({ title, step, left, right, onEdit }: ReviewCardProps) => (
    // Desktop: the answer columns run from the left padding to the card's right edge (no right
    // padding), so they line up with the design; the heading row keeps its 24px.
    <section className="break-inside-avoid rounded-lg border border-[#D5D7DA] px-3 pt-6 pb-3 xl:p-6 xl:pr-0 xl:pb-[10.5px]">
        <div className="flex items-center justify-between xl:pr-6">
            <h3 className="text-base leading-6 text-[#181D27] xl:text-xl">{title}</h3>
            {onEdit && (
                <button
                    type="button"
                    onClick={() => onEdit(step)}
                    aria-label={`Edit ${title}`}
                    className="flex items-center gap-2 px-[22px] text-base leading-6 text-[#181D27] xl:text-lg"
                >
                    <PencilIcon className="size-5" />
                    Edit
                </button>
            )}
        </div>

        {/* Mobile: one answer under the other. Desktop: every answer in one row of equal columns. */}
        <div
            className="mt-3 grid gap-2 xl:mt-[9.5px] xl:grid-cols-(--review-cols) xl:gap-0"
            style={{ "--review-cols": `repeat(${left.length + right.length}, minmax(0, 1fr))` } as CSSProperties}
        >
            <dl className="flex min-w-0 flex-col gap-2 xl:contents">
                {left.map((field) => (
                    <ReviewField key={field.label} {...field} />
                ))}
            </dl>
            <dl className="flex min-w-0 flex-col gap-2 xl:contents">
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
            <div className="flex flex-col gap-3">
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
