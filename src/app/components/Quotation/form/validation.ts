import type enContact from "@/i18n/locales/en/contact.json";
import type { QuotationData } from "./data";

/** Errors are keys of "form.errors" in the contact translations, so they show in the current language. */
export type ErrorKey = keyof (typeof enContact)["form"]["errors"];

export type DetailsField = "fullName" | "company" | "email" | "phone";
export type DetailsErrors = Partial<Record<DetailsField, ErrorKey>>;

/** Order the fields appear on screen; used to focus the first invalid one. */
export const DETAILS_FIELDS: DetailsField[] = ["fullName", "company", "email", "phone"];

/** DOM ids of the step 3 inputs. */
export const DETAILS_FIELD_IDS: Record<DetailsField, string> = {
    fullName: "full-name",
    company: "company",
    email: "email",
    phone: "phone",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Digits with an optional leading +, and spaces, dashes, dots or brackets as separators. */
const PHONE_PATTERN = /^\+?[\d\s\-().]+$/;
const PHONE_MIN_DIGITS = 8; // e.g. 012 217 312 without the leading 0
const PHONE_MAX_DIGITS = 15; // longest number allowed internationally (E.164)

export const isValidEmail = (value: string) => EMAIL_PATTERN.test(value.trim());

/*
 * Number of floors and Approximate area are optional, but if filled in they
 * must be numbers. Spaces and thousands commas are allowed ("1,200").
 */
const withoutSeparators = (value: string) => value.trim().replace(/[\s,]/g, "");

/** Whole number from 1 to 999. */
export const isValidFloors = (value: string) => /^[1-9]\d{0,2}$/.test(withoutSeparators(value));

/** Number above 0, decimals allowed: "200", "1,200", "85.5". */
export const isValidArea = (value: string) => {
    const number = withoutSeparators(value);
    return /^\d{1,9}(\.\d{1,2})?$/.test(number) && Number(number) > 0;
};

export type PropertyField = "location" | "floors" | "area";
export type PropertyErrors = Partial<Record<PropertyField, ErrorKey>>;

/** Order on screen, and DOM ids, of the step 1 fields that can show an error. */
export const PROPERTY_FIELDS: PropertyField[] = ["location", "floors", "area"];
export const PROPERTY_FIELD_IDS: Record<PropertyField, string> = {
    location: "property-location",
    floors: "number-of-floors",
    area: "approximate-area",
};

/** Step 1 errors (property type is handled by the disabled Next button). */
export const validateProperty = (data: QuotationData): PropertyErrors => {
    const errors: PropertyErrors = {};

    if (!data.location) errors.location = "locationRequired";

    if (data.floors.trim() && !isValidFloors(data.floors)) errors.floors = "floorsInvalid";

    if (data.area.trim() && !isValidArea(data.area)) errors.area = "areaInvalid";

    return errors;
};

export const isValidPhone = (value: string) => {
    const trimmed = value.trim();
    const digits = trimmed.replace(/\D/g, "").length;
    return PHONE_PATTERN.test(trimmed) && digits >= PHONE_MIN_DIGITS && digits <= PHONE_MAX_DIGITS;
};

export const validateDetails = (data: QuotationData): DetailsErrors => {
    const errors: DetailsErrors = {};

    if (!data.fullName.trim()) errors.fullName = "fullNameRequired";

    if (!data.company.trim()) errors.company = "companyRequired";

    if (!data.email.trim()) errors.email = "emailRequired";
    else if (!isValidEmail(data.email)) errors.email = "emailInvalid";

    if (!data.phone.trim()) errors.phone = "phoneRequired";
    else if (!isValidPhone(data.phone)) errors.phone = "phoneInvalid";

    return errors;
};
