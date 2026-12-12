import type { CSSProperties } from "react";
import { useContactText } from "../../useContactText";
import { LOCATION_KEYS, LOCATIONS, SERVICES, formatArea, type QuotationData } from "../data";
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

const ReviewCard = ({ title, step, left, right, onEdit }: ReviewCardProps) => {
    const { t } = useContactText();
    return (
    // Desktop: the answer columns run from the left padding to the card's right edge (no right
    // padding), so they line up with the design; the heading row keeps its 24px.
    <section className="break-inside-avoid rounded-lg border border-[#D5D7DA] px-3 pt-6 pb-3 xl:p-6 xl:pr-0 xl:pb-[10.5px]">
        <div className="flex items-center justify-between xl:pr-6">
            <h3 className="text-base leading-6 text-[#181D27] xl:text-xl">{title}</h3>
            {onEdit && (
                <button
                    type="button"
                    onClick={() => onEdit(step)}
                    aria-label={t("form.review.editLabel", { title })}
                    className="flex items-center gap-2 px-[22px] text-base leading-6 text-[#181D27] xl:text-lg"
                >
                    <PencilIcon className="size-5" />
                    {t("form.review.edit")}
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
};

const ReviewStep = ({ data, onEdit }: ReviewStepProps) => {
    const { t, tKey } = useContactText();

    /** Label of a stored option value in the current language, e.g. "hotel" → "Hotel". */
    const optionLabel = (group: string, value: string | null) => (value ? tKey(`options.${group}.${value}`) : "");

    const services = SERVICES.filter(({ value }) => data.services.includes(value))
        .map(({ value }) => tKey(`options.services.${value}.label`))
        .join(", ");

    // The design shows the district only ("Daun Penh"), not "Phnom Penh, Daun Penh".
    const location = data.location
        ? tKey(`locations.${LOCATION_KEYS[data.location as (typeof LOCATIONS)[number]]}`).replace(
              t("locationPrefix"),
              "",
          )
        : "";

    return (
        <div>
            <div className="flex flex-col gap-3">
                <ReviewCard
                    title={t("form.review.propertyTitle")}
                    step={1}
                    onEdit={onEdit}
                    left={[
                        { label: t("form.review.propertyType"), value: optionLabel("propertyType", data.propertyType) },
                        { label: t("form.review.floors"), value: data.floors },
                    ]}
                    right={[
                        { label: t("form.review.location"), value: location },
                        { label: t("form.review.area"), value: formatArea(data.area) },
                    ]}
                />
                <ReviewCard
                    title={t("form.review.servicesTitle")}
                    step={2}
                    onEdit={onEdit}
                    left={[
                        { label: t("form.review.requiredServices"), value: services },
                        { label: t("form.review.desiredStart"), value: optionLabel("desiredStart", data.desiredStart) },
                    ]}
                    right={[
                        { label: t("form.review.contractType"), value: optionLabel("contractType", data.contractType) },
                    ]}
                />
                <ReviewCard
                    title={t("form.review.detailsTitle")}
                    step={3}
                    onEdit={onEdit}
                    left={[
                        { label: t("form.review.fullName"), value: data.fullName },
                        { label: t("form.review.email"), value: data.email },
                        {
                            label: t("form.review.preferredContact"),
                            value: optionLabel("preferredContact", data.preferredContact),
                        },
                    ]}
                    right={[
                        { label: t("form.review.companyName"), value: data.company },
                        { label: t("form.review.phoneNumber"), value: data.phone },
                        { label: t("form.review.additionalInfo"), value: data.additionalInfo },
                    ]}
                />
            </div>
        </div>
    );
};

export default ReviewStep;
