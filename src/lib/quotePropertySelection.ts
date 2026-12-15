import { useEffect, useEffectEvent } from "react";

/**
 * Shared contract between the "What kind of property?" strip and the
 * quotation form (owned by Monineath).
 *
 * The strip calls `selectQuotePropertyType("office")`; the form calls
 * `useQuotePropertySelection(...)` once and sets its `propertyType` there.
 * Neither component imports the other.
 *
 * The values must match `PROPERTY_TYPES[].value` in
 * `src/app/components/Quotation/form/data.ts`.
 */
export const QUOTE_PROPERTY_TYPES = ["residential", "office", "hotel", "football-stadium"] as const;
export type QuotePropertyType = (typeof QUOTE_PROPERTY_TYPES)[number];

const EVENT_NAME = "winclean:quote-property-selected";

export const selectQuotePropertyType = (value: QuotePropertyType) => {
  window.dispatchEvent(new CustomEvent<QuotePropertyType>(EVENT_NAME, { detail: value }));
};

/** Calls `onSelect` whenever a property type is chosen outside the form. */
export const useQuotePropertySelection = (onSelect: (value: QuotePropertyType) => void) => {
  const handleSelect = useEffectEvent(onSelect);

  useEffect(() => {
    const listener = (event: Event) => {
      handleSelect((event as CustomEvent<QuotePropertyType>).detail);
    };
    window.addEventListener(EVENT_NAME, listener);
    return () => window.removeEventListener(EVENT_NAME, listener);
  }, []);
};
