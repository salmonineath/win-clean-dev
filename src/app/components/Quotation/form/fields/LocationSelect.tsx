"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useContactText } from "../../useContactText";
import { LOCATION_KEYS, LOCATIONS } from "../data";
import { ChevronDownIcon } from "../icons";

type LocationSelectProps = {
    id: string;
    value: string | null;
    onChange: (value: string) => void;
    /** Error message shown under the field (by the parent); turns the border red. */
    error?: string;
};

const LocationSelect = ({ id, value, onChange, error }: LocationSelectProps) => {
    const { t, tKey } = useContactText();
    /** Name shown for a stored (English) location, in the current language. */
    const locationName = (location: string) =>
        tKey(`locations.${LOCATION_KEYS[location as (typeof LOCATIONS)[number]]}`);
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const rootRef = useRef<HTMLDivElement>(null);
    const listId = useId();

    // Close when clicking anywhere outside the field.
    useEffect(() => {
        if (!open) return;
        const handlePointerDown = (event: PointerEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener("pointerdown", handlePointerDown);
        return () => document.removeEventListener("pointerdown", handlePointerDown);
    }, [open]);

    const openList = () => {
        setActiveIndex(value ? LOCATIONS.indexOf(value as (typeof LOCATIONS)[number]) : -1);
        setOpen(true);
    };

    const select = (location: string) => {
        onChange(location);
        setOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (!open) {
            if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
                event.preventDefault();
                openList();
            }
            return;
        }

        switch (event.key) {
            case "ArrowDown":
                event.preventDefault();
                setActiveIndex((i) => Math.min(i + 1, LOCATIONS.length - 1));
                break;
            case "ArrowUp":
                event.preventDefault();
                setActiveIndex((i) => Math.max(i - 1, 0));
                break;
            case "Enter":
            case " ":
                event.preventDefault();
                if (activeIndex >= 0) select(LOCATIONS[activeIndex]);
                break;
            case "Escape":
            case "Tab":
                setOpen(false);
                break;
        }
    };

    return (
        <div ref={rootRef} className="relative">
            <button
                id={id}
                type="button"
                role="combobox"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={listId}
                aria-activedescendant={open && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
                aria-required="true"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
                onClick={() => (open ? setOpen(false) : openList())}
                onKeyDown={handleKeyDown}
                className={`flex h-10 w-full items-center rounded-lg border px-4 text-left text-xs text-[#181D27] outline-none xl:text-sm ${
                    error ? "border-[#D92D20]" : "border-[#D5D7DA] focus-visible:border-[#2565B3]"
                }`}
            >
                <span className={value ? undefined : "text-[#181D27]/70 xl:text-[#181D27]"}>
                    {value ? locationName(value) : t("form.property.locationPlaceholder")}
                </span>
                <ChevronDownIcon
                    className={`absolute right-5 size-4 text-[#2565B3] ${open ? "rotate-180" : ""}`}
                />
            </button>

            {open && (
                <ul
                    id={listId}
                    role="listbox"
                    aria-labelledby={id}
                    // Mobile: the list opens 17px below the field. Desktop: it opens over the
                    // field and its label, 1px wider on the left. Both as designed.
                    className="absolute top-[calc(100%+17px)] right-0 left-0 z-10 overflow-hidden rounded-[10px] border border-[#D5D7DA] bg-white xl:top-[-29px] xl:left-[-1px]"
                >
                    <li role="presentation" className="flex h-10 items-center bg-[#F5F5F5] px-3 text-sm text-[#181D27]">
                        {t("form.property.selectLocation")}
                    </li>
                    {LOCATIONS.map((location, index) => (
                        <li
                            key={location}
                            id={`${listId}-${index}`}
                            role="option"
                            aria-selected={location === value}
                            onPointerEnter={() => setActiveIndex(index)}
                            onClick={() => select(location)}
                            className={`h-11 cursor-pointer px-3 pt-3 text-sm leading-6 text-[#181D27] ${
                                index === activeIndex ? "bg-[#F5F5F5]" : ""
                            }`}
                        >
                            {locationName(location)}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default LocationSelect;
