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

export type QuotationData = {
    propertyType: string | null;
    location: string | null;
    floors: string;
    area: string;
};

export const INITIAL_DATA: QuotationData = {
    propertyType: null,
    location: null,
    floors: "",
    area: "",
};
