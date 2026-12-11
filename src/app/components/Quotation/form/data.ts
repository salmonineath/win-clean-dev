import type { ComponentType } from "react";
import { BuildingIcon, HotelIcon, OfficeIcon, OtherIcon, StadiumIcon } from "./icons";

export const STEPS = [
    { number: 1, label: "Your property" },
    { number: 2, label: "Services" },
    { number: 3, label: "Your details" },
    { number: 4, label: "Review" },
] as const;

export type PropertyType = {
    value: string;
    label: string;
    icon: ComponentType<{ className?: string }>;
};

export const PROPERTY_TYPES: PropertyType[] = [
    { value: "residential", label: "Condominium or residential building", icon: BuildingIcon },
    { value: "office", label: "Office", icon: OfficeIcon },
    { value: "hotel", label: "Hotel", icon: HotelIcon },
    { value: "football-stadium", label: "Football stadium", icon: StadiumIcon },
    { value: "other", label: "Other", icon: OtherIcon },
];

export const LOCATIONS = [
    "Phnom Penh, Chamkar Mon",
    "Phnom Penh, Daun Penh",
    "Phnom Penh, Prampir Makara",
    "Phnom Penh, Tuol Kouk",
    "Phnom Penh, Boeng Keng Kang",
    "Phnom Penh, Chroy Changvar",
    "Phnom Penh, Sen Sok",
    "Phnom Penh, Mean Chey",
    "Phnom Penh, Chbar Ampov",
    "Phnom Penh, Russey Keo",
    "Phnom Penh, Por Sen Chey",
    "Phnom Penh, Dangkao",
    "Phnom Penh, Prek Pnov",
    "Phnom Penh, Kamboul",
    "Outside Phnom Penh",
] as const;

export type Option = { value: string; label: string };

export type ServiceOption = Option & { description: string };

export const SERVICES: ServiceOption[] = [
    {
        value: "cleaning",
        label: "Cleaning",
        // The design truncates this one after "car parks an…"; the ending is a placeholder.
        description:
            "Daily and periodic cleaning of all surfaces: lobbies, corridors, offices, rooms, car parks and outdoor areas.",
    },
    {
        value: "window-cleaning",
        label: "Window cleaning",
        description: "Windows, glass doors and glass walls, inside and out.",
    },
    {
        value: "security",
        label: "Security and guarding",
        description: "Trained guards for entrances, lobbies, car parks and patrols.",
    },
    {
        value: "maintenance",
        label: "Maintenance work",
        description: "Day-to-day maintenance and small repairs, so that everything keeps working.",
    },
    {
        value: "property-management",
        label: "Property management",
        description:
            "Lobby and reception management, with hostesses, for residential and office buildings.",
    },
];

export const CONTRACT_TYPES: Option[] = [
    { value: "recurring", label: "Recurring contract" },
    { value: "one-time", label: "One-time job" },
];

export const DESIRED_STARTS: Option[] = [
    { value: "asap", label: "As soon as possible" },
    { value: "within-a-month", label: "Within a month" },
    { value: "later", label: "Later" },
];

export const PREFERRED_CONTACTS: Option[] = [
    { value: "phone", label: "Phone call" },
    { value: "email", label: "Email" },
    { value: "telegram", label: "Telegram" },
];

export type QuotationData = {
    // Step 1 – Your property
    propertyType: string | null;
    location: string | null;
    floors: string;
    area: string;
    // Step 2 – Services
    services: string[];
    contractType: string | null;
    desiredStart: string | null;
    // Step 3 – Your details
    fullName: string;
    company: string;
    email: string;
    phone: string;
    preferredContact: string | null;
    additionalInfo: string;
};

export const INITIAL_DATA: QuotationData = {
    propertyType: null,
    location: null,
    floors: "",
    area: "",
    services: [],
    contractType: null,
    desiredStart: null,
    fullName: "",
    company: "",
    email: "",
    phone: "",
    preferredContact: null,
    additionalInfo: "",
};

/** Label for a stored option value, e.g. "hotel" → "Hotel". */
export const labelOf = (options: Option[], value: string | null) =>
    options.find((option) => option.value === value)?.label ?? "";

/** Area label and unit, shared by the form, Review step and email. */
export const AREA_LABEL = "Approximate area (m²)";

/**
 * Adds "m²" to a plain number ("300" → "300 m²"). Anything else is shown as
 * typed, so "300 m2" or "1,200 sqft" don't end up with a second unit.
 */
export const formatArea = (area: string) => {
    const value = area.trim().replace(/\.$/, ""); // "200." → "200"
    return /^[\d\s.,]+$/.test(value) ? `${value} m²` : value;
};
