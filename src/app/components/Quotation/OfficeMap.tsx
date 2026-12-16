"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { PhotoReveal } from "@/app/components/motion/PhotoReveal";
import { MAPS_HREF } from "@/app/layouts/navLinks";
import { CONTACT } from "@/lib/site";
import type { Language } from "@/i18n/config";

// Figma's white glass button edge, flattened (see ContactUsSection).
const GLASS_EDGE_WHITE =
  "shadow-[0_0_2px_0_#0000001a,0_1px_8px_0_#0000001a,inset_0_0_0_1px_#e3e3e3,inset_0_-1px_0_#d6d6d6]";

// Google's free map embed (no API key): a pin on the office coordinates,
// street level (zoom 17), with Google's labels in the page language.
//
// Dark map: the free embed can't be restyled, so a colour filter turns it
// dark. invert + hue-rotate(180deg) swaps light and dark but keeps the hues
// (water stays blue, the pin stays red); saturate brings the colours back.
// A navy layer over it (multiply, click-through) tints the greys to the
// section's navy. Only the picture changes: drag and zoom work as before.
// The map starts light; the sun/moon button in the top-right corner switches
// it between light and dark.
const DARK_MAP =
  "[filter:invert(92%)_hue-rotate(180deg)_saturate(160%)_brightness(92%)]";
const embedUrl = (language: Language, zoom: number) => {
  const { latitude, longitude } = CONTACT.geo;
  return `https://maps.google.com/maps?q=${latitude},${longitude}&z=${zoom}&hl=${language}&output=embed`;
};

// Clicking the red pin zooms in on the office, one step per click: street
// (17), block (19), building (20). Not 21: Google's map is almost empty there.
const ZOOM_STEPS = [17, 19, 20];

type OfficeMapProps = {
  language: Language;
  title: string;
  linkLabel: string;
  buttonLabel: string;
  darkModeLabel: string;
  lightModeLabel: string;
  zoomLabel: string;
  className?: string;
};

// Office location map: a live Google Map (drag and zoom) with the "Open in
// Google Maps" button over its top-left corner (the bottom-left corner holds
// Google's logo, which must stay visible); it opens the office in a new tab. The map
// only loads when it comes near the screen (loading="lazy").
export const OfficeMap = ({
  language,
  title,
  linkLabel,
  buttonLabel,
  darkModeLabel,
  lightModeLabel,
  zoomLabel,
  className = "",
}: OfficeMapProps) => {
  const [dark, setDark] = useState(false);
  const [zoomStep, setZoomStep] = useState(0);
  const zoom = ZOOM_STEPS[zoomStep];
  const mapRef = useRef<HTMLIFrameElement>(null);
  // Which map (language and zoom) the visitor has dragged. A new language or
  // zoom reloads the map with the pin back in the middle.
  const mapKey = `${language}-${zoom}`;
  const [movedMap, setMovedMap] = useState<string | null>(null);
  const mapMoved = movedMap === mapKey;
  const canZoom = zoomStep < ZOOM_STEPS.length - 1;

  // The page can't see clicks inside Google's map, but it loses focus to it
  // when the visitor starts using it (drag, zoom buttons, tap).
  useEffect(() => {
    const onBlur = () => {
      if (document.activeElement === mapRef.current) setMovedMap(mapKey);
    };
    window.addEventListener("blur", onBlur);
    return () => window.removeEventListener("blur", onBlur);
  }, [mapKey]);

  return (
    <div
      className={`relative overflow-hidden transition-colors duration-500 ${dark ? "bg-[#1b2633]" : "bg-[#e5e3df]"} ${className}`}
    >
      <PhotoReveal plate="#101f32" delay={0.15}>
        <iframe
          // A new address when the language or zoom changes, so Google
          // reloads the map with its labels in that language, at that zoom.
          key={mapKey}
          ref={mapRef}
          src={embedUrl(language, zoom)}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className={`absolute inset-0 size-full border-0 transition-[filter] duration-500 ${dark ? DARK_MAP : ""}`}
        />
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 bg-[#9fb6d6] mix-blend-multiply transition-opacity duration-500 ${dark ? "opacity-100" : "opacity-0"}`}
        />
      </PhotoReveal>

      {/* Clicking the red pin zooms in on the office (ZOOM_STEPS). The pin is
          drawn inside Google's map, where the page can't see clicks, so an
          invisible button covers it: the pin's tip is on the office, in the
          middle of the map. Once the visitor drags the map the pin moves away,
          so the button goes too, until the map reloads. */}
      {!mapMoved && canZoom && (
        <button
          type="button"
          aria-label={zoomLabel}
          title={zoomLabel}
          onClick={() => setZoomStep((step) => Math.min(step + 1, ZOOM_STEPS.length - 1))}
          className="absolute top-1/2 left-1/2 z-[5] h-11 w-8 -translate-x-1/2 -translate-y-full cursor-zoom-in rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2565b3]"
        />
      )}

      <a
        href={MAPS_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={linkLabel}
        className={`lift absolute top-4 left-4 z-10 flex items-center gap-2 rounded-[4px] bg-white px-[14px] py-2 text-xs leading-[14px] font-medium whitespace-nowrap text-[#2565b3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2565b3] sm:px-[21px] sm:py-3.5 sm:text-lg sm:leading-6 ${GLASS_EDGE_WHITE}`}
      >
        <Image
          src="/images/contact-us/google-maps.svg"
          alt=""
          width={20}
          height={24}
          className="h-5 w-[17px] sm:h-6 sm:w-5"
        />
        <span className="[text-shadow:0px_0.5px_4px_#0000001f]">
          {buttonLabel}
        </span>
        <Image
          src="/images/contact-us/external-link-blue.svg"
          alt=""
          width={20}
          height={20}
          className="size-5"
        />
      </a>

      {/* Light / dark map: shows the mode it switches to (moon in light
            mode, sun in dark mode). */}
      <button
        type="button"
        aria-pressed={dark}
        aria-label={dark ? lightModeLabel : darkModeLabel}
        title={dark ? lightModeLabel : darkModeLabel}
        onClick={() => setDark((value) => !value)}
        className={`lift absolute top-4 right-4 z-10 flex size-9 items-center justify-center rounded-[4px] bg-white text-[#2565b3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2565b3] sm:size-[52px] ${GLASS_EDGE_WHITE}`}
      >
        {dark ? (
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="size-5 sm:size-6"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </svg>
        ) : (
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5 sm:size-6"
          >
            <path d="M20.5 14.1A8.5 8.5 0 1 1 9.9 3.5a6.6 6.6 0 0 0 10.6 10.6Z" />
          </svg>
        )}
      </button>
    </div>
  );
};
