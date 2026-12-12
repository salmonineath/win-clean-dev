import { INITIAL_DATA, STEPS, type QuotationData } from "./data";

/*
 * The quotation form keeps an unsent request in localStorage, so a visitor who
 * leaves or reloads the page can carry on where they stopped. Only this browser
 * sees it, and it is removed once the request is sent or the visitor clears it.
 */

const STORAGE_KEY = "winclean.quotation-draft";

export type Draft = { data: QuotationData; step: number; maxReachedStep: number };

const isStringOrNull = (value: unknown) => value === null || typeof value === "string";

/** Keeps only fields that have the expected type, so an old or edited draft can't break the form. */
const parseData = (raw: unknown): QuotationData => {
    const source = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
    const data: Record<string, unknown> = { ...INITIAL_DATA };
    for (const [key, initial] of Object.entries(INITIAL_DATA)) {
        const value = source[key];
        if (Array.isArray(initial)) {
            if (Array.isArray(value) && value.every((item) => typeof item === "string")) data[key] = value;
        } else if (initial === null ? isStringOrNull(value) : typeof value === "string") {
            data[key] = value;
        }
    }
    return data as QuotationData;
};

const parseStep = (value: unknown) =>
    typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= STEPS.length ? value : 1;

/** True when the visitor has answered at least one question. */
export const hasAnswers = (data: QuotationData) =>
    Object.entries(INITIAL_DATA).some(([key, initial]) => {
        const value = data[key as keyof QuotationData];
        return Array.isArray(initial) ? (value as string[]).length > 0 : value !== initial;
    });

export const loadDraft = (): Draft | null => {
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (!stored) return null;
        const parsed = JSON.parse(stored) as Record<string, unknown>;
        const data = parseData(parsed.data);
        if (!hasAnswers(data)) return null;
        const maxReachedStep = parseStep(parsed.maxReachedStep);
        return { data, maxReachedStep, step: Math.min(parseStep(parsed.step), maxReachedStep) };
    } catch {
        // Storage blocked (private mode, settings) or not valid JSON: start fresh.
        return null;
    }
};

export const saveDraft = (draft: Draft) => {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
        // Storage full or blocked: the form still works, the draft just isn't kept.
    }
};

export const clearDraft = () => {
    try {
        window.localStorage.removeItem(STORAGE_KEY);
    } catch {
        // Nothing to clear if storage is blocked.
    }
};
