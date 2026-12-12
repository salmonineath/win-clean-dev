import {
    CONTRACT_TYPES,
    DESIRED_STARTS,
    LOCATIONS,
    PREFERRED_CONTACTS,
    PROPERTY_TYPES,
    SERVICES,
    type QuotationData,
} from "./data";
import { validateDetails, validateProperty } from "./validation";

/*
 * Server-side check of a submitted quotation. The browser already validates,
 * but anyone can post to the server directly, so every value is checked again:
 * known option values only, required answers present, and length limits.
 */

const MAX_LENGTH = {
    short: 100, // floors, area
    name: 200, // full name, company
    email: 254, // longest valid email address
    phone: 40,
    message: 2000, // additional information
};

const isOneOf = (options: { value: string }[], value: unknown): value is string =>
    typeof value === "string" && options.some((option) => option.value === value);

const text = (value: unknown, max: number): string | null =>
    typeof value === "string" && value.length <= max ? value.trim() : null;

const optionalChoice = (options: { value: string }[], value: unknown): string | null | undefined =>
    value === null ? null : isOneOf(options, value) ? value : undefined;

/** Returns clean data, or null if anything is missing or not allowed. */
export const parseQuotation = (input: unknown): QuotationData | null => {
    if (typeof input !== "object" || input === null) return null;
    const raw = input as Record<string, unknown>;

    const location =
        raw.location === null
            ? null
            : LOCATIONS.find((place) => place === raw.location) ?? undefined;
    const desiredStart = optionalChoice(DESIRED_STARTS, raw.desiredStart);
    const preferredContact = optionalChoice(PREFERRED_CONTACTS, raw.preferredContact);

    const services = Array.isArray(raw.services) ? raw.services : null;
    const servicesValid =
        services !== null &&
        services.length > 0 &&
        services.every((service) => isOneOf(SERVICES, service)) &&
        new Set(services).size === services.length;

    const data = {
        propertyType: isOneOf(PROPERTY_TYPES, raw.propertyType) ? raw.propertyType : null,
        location,
        floors: text(raw.floors, MAX_LENGTH.short),
        area: text(raw.area, MAX_LENGTH.short),
        services: servicesValid ? (services as string[]) : null,
        contractType: isOneOf(CONTRACT_TYPES, raw.contractType) ? raw.contractType : null,
        desiredStart,
        fullName: text(raw.fullName, MAX_LENGTH.name),
        company: text(raw.company, MAX_LENGTH.name),
        email: text(raw.email, MAX_LENGTH.email),
        phone: text(raw.phone, MAX_LENGTH.phone),
        preferredContact,
        additionalInfo: text(raw.additionalInfo, MAX_LENGTH.message),
    };

    if (
        data.propertyType === null ||
        data.location === undefined ||
        data.floors === null ||
        data.area === null ||
        data.services === null ||
        data.contractType === null ||
        data.desiredStart === undefined ||
        data.fullName === null ||
        data.company === null ||
        data.email === null ||
        data.phone === null ||
        data.preferredContact === undefined ||
        data.additionalInfo === null
    ) {
        return null;
    }

    const parsed: QuotationData = {
        propertyType: data.propertyType,
        location: data.location,
        floors: data.floors,
        area: data.area,
        services: data.services,
        contractType: data.contractType,
        desiredStart: data.desiredStart,
        fullName: data.fullName,
        company: data.company,
        email: data.email,
        phone: data.phone,
        preferredContact: data.preferredContact,
        additionalInfo: data.additionalInfo,
    };

    // Same required-field and format rules as steps 1 and 3 in the browser.
    const hasErrors =
        Object.keys(validateProperty(parsed)).length > 0 || Object.keys(validateDetails(parsed)).length > 0;
    return hasErrors ? null : parsed;
};
