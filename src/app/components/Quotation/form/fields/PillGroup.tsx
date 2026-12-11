import type { CSSProperties } from "react";
import type { Option } from "../data";
import { CheckIcon } from "../icons";

type PillGroupProps = {
    name: string;
    label: string;
    labelId: string;
    options: Option[];
    value: string | null;
    onChange: (value: string) => void;
    /** Desktop: pills sit in one row at this width. */
    pillWidth: number;
    /** Mobile: pills stack full width, capped at this width when set. */
    mobileMaxWidth?: number;
    className?: string;
};

/*
 * Single-choice radio pills (Contract type, Desired start, Preferred contact).
 * The design only shows them unselected; the selected state reuses the step 1
 * selected radio: #2565B3 fill with a white check.
 */
const PillGroup = ({
    name,
    label,
    labelId,
    options,
    value,
    onChange,
    pillWidth,
    mobileMaxWidth,
    className,
}: PillGroupProps) => (
    <div className={className}>
        <p id={labelId} className="text-sm leading-5 text-[#181D27]">
            {label}
        </p>
        <div
            role="radiogroup"
            aria-labelledby={labelId}
            className="mt-[6px] grid max-w-(--pill-max) gap-[10px] xl:max-w-none xl:grid-cols-(--pill-cols)"
            style={
                {
                    "--pill-cols": `repeat(${options.length}, ${pillWidth}px)`,
                    "--pill-max": mobileMaxWidth ? `${mobileMaxWidth}px` : "none",
                } as CSSProperties
            }
        >
            {options.map((option) => {
                const checked = value === option.value;

                return (
                    <label
                        key={option.value}
                        className="flex h-12 cursor-pointer items-center gap-3 rounded-lg border border-[#D5D7DA] pl-[15px] text-sm text-[#181D27] has-focus-visible:border-[#2565B3]"
                    >
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={checked}
                            onChange={() => onChange(option.value)}
                            className="sr-only"
                        />
                        <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center">
                            <span
                                className={`size-5 rounded-full ${
                                    checked ? "bg-[#2565B3] text-white" : "border-[1.5px] border-[#D5D7DA]"
                                }`}
                            >
                                {checked && <CheckIcon className="size-5" />}
                            </span>
                        </span>
                        {option.label}
                    </label>
                );
            })}
        </div>
    </div>
);

export default PillGroup;
