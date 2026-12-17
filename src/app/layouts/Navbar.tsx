"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { useTranslation } from "react-i18next";

import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  languagePath,
  localizePath,
  isSupportedLanguage,
  type Language,
} from "@/i18n/config";

import {
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  REQUEST_QUOTE_HREF,
  SECTION_IDS,
} from "./navLinks";
import { useSectionHref } from "./useSectionHref";

// The Figma "Button" component used by both mobile menu buttons. The Figma
// export also lists inner shadows, but they do not show in the design (the
// quote button is plain white, the call button has only a faint 1px edge), so
// they are left out. Hover and pressed colours: see usePress and MenuRow.
const MENU_BUTTON =
  "relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-[2px] px-[21px] py-[14px] text-[18px] leading-6 font-bold whitespace-nowrap shadow-[0px_0px_2px_0px_#0000001a,0px_1px_8px_0px_#0000001a] transition-colors [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export const Navbar = () => {
  const { t, i18n } = useTranslation("navbar");
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // The nav link of the section in the middle of the screen (see below).
  const [activeHref, setActiveHref] = useState<string | null>(null);

  const language: Language = isSupportedLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;
  const sectionHref = useSectionHref(language);

  // The page's own language (<html lang>) follows the chosen one, for screen
  // readers, browser translation and the Khmer font rules (WC-09).
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Each language has its own pages (/, /fr, /km, /news/... and /fr/news/...).
  // A visitor who chose French or Khmer before and opens an English page is
  // sent to the same page in their language.
  useEffect(() => {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (language === DEFAULT_LANGUAGE && isSupportedLanguage(saved) && saved !== language) {
      router.replace(localizePath(pathname, language, saved) + window.location.hash, { scroll: false });
    }
  }, [language, pathname, router]);

  // At the top of the page the navbar is see-through over the hero photo (as in
  // Figma). After 40px of scrolling it gets a solid background, so it stays
  // readable, and becomes a little smaller (see `shrunk`).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    // Restored scroll position (e.g. after a refresh halfway down the page).
    const frame = window.requestAnimationFrame(onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  // Active link: the section crossing a line just above the middle of the
  // screen. The whole quotation section (the form at #quote and the office
  // block under it) counts as Contact, like the Contact us section itself.
  useEffect(() => {
    const owners = new Map<Element, string>();
    for (const link of NAV_LINKS) {
      const section = document.getElementById(link.href.slice(1));
      if (section) owners.set(section, link.href);
    }
    const contactHref = NAV_LINKS.find((link) => link.href === `#${SECTION_IDS.contact}`)?.href;
    const quote = document.getElementById(SECTION_IDS.requestQuote);
    if (quote && contactHref) owners.set(quote.closest("section") ?? quote, contactHref);

    const crossing = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) crossing.add(entry.target);
          else crossing.delete(entry.target);
        }
        // The last one in page order wins if two touch the line.
        const current = [...owners.keys()].filter((section) => crossing.has(section)).pop();
        setActiveHref(current ? (owners.get(current) ?? null) : null);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    owners.forEach((_, section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  // Go to the same page in that language, at the same place on the page.
  const changeLanguage = (next: Language) => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    if (next !== language) {
      router.push(localizePath(pathname, language, next) + window.location.hash, { scroll: false });
    }
  };

  // Smaller after scrolling (not while the menu is open). Only what you see
  // shrinks: the header keeps its height in the page, so nothing below moves
  // (the hero sits under it and in-page links leave room for it).
  const shrunk = scrolled && !menuOpen;
  const compactNav = language === "fr";

  const background = menuOpen
    ? "bg-[#101f32]"
    : scrolled
      ? "bg-[#001736]/90 backdrop-blur-md"
      : // Figma mobile navbar: white 20% + 5% layers (about 24%); desktop 5%.
        "bg-white/[0.24] lg:bg-white/5";

  return (
    // header-in: slides down into place when the page opens (src/app/motion.css).
    // pointer-events: when shrunk, the strip under the visible bar is
    // see-through, so clicks there reach the page; links and buttons opt back in.
    <header
      lang={language}
      className="header-in pointer-events-none sticky top-0 z-50 w-full px-[18px] font-[family-name:var(--font-inter)] lg:px-[calc(64*var(--u))]"
    >
      {/* The bar's background, on its own layer so it can shrink from the
          bottom (scale only: no layout change): 60.784px to 52px on phones.
          On desktop the bar is always 72 design px (its scrolled size), so it
          doesn't change height when the page scrolls. */}
      <span
        aria-hidden
        className={`absolute inset-0 -z-10 origin-top transition-[background-color,scale] duration-300 ease-(--ease) ${background} ${
          shrunk ? "scale-y-[0.855] lg:scale-y-100" : ""
        }`}
      />
      {/* Mobile: Figma puts the row 4px from the top and 16px from the bottom.
          Shrunk: the row moves up to stay centred in the smaller bar, and the
          logo gets a little smaller. */}
      <nav
        className={`mx-auto flex h-[var(--header-h)] w-full items-center justify-between gap-3 pt-1 pb-4 lg:max-w-[1312px] transition-[translate] duration-300 ease-(--ease) lg:py-0 [&_a]:pointer-events-auto [&_button]:pointer-events-auto ${
          shrunk ? "-translate-y-1 lg:translate-y-0" : ""
        }`}
      >
        {/* Brand logo */}
        <Link
          href={languagePath(language)}
          className={`shrink-0 origin-left transition-[scale] duration-300 ease-(--ease) ${shrunk ? "scale-[0.88] lg:scale-100" : ""}`}
          aria-label={t("homeLink")}
          onClick={closeMenu}
        >
          <Image
            src="/images/brand-logo.png"
            alt={t("logoAlt")}
            width={176}
            height={53}
            priority
            // Desktop: the size the logo had once the page scrolled (88% of
            // Figma's 176 design px from 1280px, of 144 below), at all times.
            className="h-auto w-[114.196px] lg:w-[calc(127*var(--u))] xl:w-[calc(155*var(--u))]"
          />
        </Link>

        {/* Desktop */}
        {/* French labels are longer: below 1280px the gaps get smaller so the
            row still fits at 1024px (English and Khmer are unchanged). */}
        <div
          className={`hidden flex-1 items-center justify-end lg:flex ${
            compactNav ? "gap-[calc(8*var(--u))] xl:gap-[calc(40*var(--u))]" : "gap-[calc(40*var(--u))]"
          }`}
        >
          <ul
            className={`flex items-center ${
              compactNav ? "gap-[calc(2*var(--u))] xl:gap-[calc(8*var(--u))]" : "gap-[calc(8*var(--u))]"
            }`}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.key}>
                <Link
                  href={sectionHref(link.href)}
                  aria-current={activeHref === link.href ? "true" : undefined}
                  // Hover, and the section in view (aria-current): a 1px
                  // underline draws in from the left (::after, takes no space).
                  className="relative px-[calc(4*var(--u))] py-[calc(2*var(--u))] text-[length:calc(14*var(--u))] leading-[calc(16*var(--u))] font-medium whitespace-nowrap text-white transition-opacity after:absolute after:inset-x-[calc(4*var(--u))] after:-bottom-[calc(3*var(--u))] after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out hover:opacity-80 hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=true]:after:scale-x-100"
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>

          <div
            className={`flex items-center ${
              compactNav ? "gap-[calc(8*var(--u))] xl:gap-[calc(12*var(--u))]" : "gap-[calc(12*var(--u))]"
            }`}
          >
            <LanguageSwitch language={language} onChange={changeLanguage} label={t("language")} />
            <QuoteButton href={sectionHref(REQUEST_QUOTE_HREF)} label={t("requestQuote")} />
          </div>
        </div>

        {/* Mobile: language switch and menu toggle, 12px apart */}
        <div className="flex flex-1 items-center justify-end gap-3 lg:hidden">
          <LanguageSwitch language={language} onChange={changeLanguage} label={t("language")} />
          <button
            type="button"
            // 24px icon as in Figma, with a larger invisible touch area.
            className="relative flex size-6 shrink-0 items-center justify-center after:absolute after:-inset-2.5"
            aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Image
              src={menuOpen ? "/images/navbar/close.svg" : "/images/navbar/menu.svg"}
              alt=""
              width={24}
              height={24}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu: drops down under the header, over a blurred page. The
          panel slides in (menu-in) and its links follow one after another;
          the buttons come with the panel itself (animating them separately
          would break the call button's blended fill while they move). */}
      {menuOpen && (
        <>
          <div
            aria-hidden
            className="fade-in pointer-events-auto fixed inset-x-0 top-[var(--header-h)] bottom-0 bg-[#0c1828]/80 backdrop-blur-[6px] lg:hidden"
            onClick={closeMenu}
          />
          <div
            id="mobile-menu"
            className="menu-in pointer-events-auto absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-h))] overflow-y-auto bg-[#101f32] px-4 pb-[19.216px] lg:hidden"
          >
            <ul className="border-t-[0.5px] border-[#30445a]">
              {NAV_LINKS.map((link, index) => (
                <li
                  key={link.key}
                  className="menu-in-item"
                  style={{ "--i": index } as CSSProperties}
                >
                  <MenuRow
                    href={sectionHref(link.href)}
                    label={t(link.key)}
                    current={activeHref === link.href}
                    onSelect={closeMenu}
                  />
                </li>
              ))}
            </ul>

            <MenuActions
              quoteHref={sectionHref(REQUEST_QUOTE_HREF)}
              quoteLabel={t("requestQuote")}
              callLabel={t("call", { phone: PHONE_DISPLAY })}
              onSelect={closeMenu}
            />
          </div>
        </>
      )}
    </header>
  );
};

// Hover and pressed state for the mobile menu, tracked with pointer events and
// exposed as data-hovered / data-pressed for styling. CSS is not enough here:
// - :active is unreliable on touch screens (Chrome's touch mode and iOS Safari
//   often never apply it while a finger is held down);
// - :hover sticks after a tap on phones, and Tailwind's hover: only works on
//   devices that report a mouse.
// So hover follows a real mouse or pen only, and press follows any pointer.
// A long press on a phone does not open the browser's link menu, so the
// colour stays while the finger is held.
const usePress = () => {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const pointerType = useRef("");
  return {
    "data-hovered": hovered ? "" : undefined,
    "data-pressed": pressed ? "" : undefined,
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== "touch") setHovered(true);
    },
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      pointerType.current = event.pointerType;
      setPressed(true);
    },
    onPointerUp: () => setPressed(false),
    onPointerCancel: () => setPressed(false),
    onPointerLeave: () => {
      setHovered(false);
      setPressed(false);
    },
    onContextMenu: (event: MouseEvent<HTMLElement>) => {
      if (pointerType.current === "touch") event.preventDefault();
    },
  };
};

// Shared by the rows and buttons: no grey tap flash, no text selection or
// iOS link preview on a long press.
const PRESSABLE =
  "select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]";

// One menu link: 48px row with a › chevron. Hover and press show a rounded
// highlight inside the row (Figma's "hover highlight"), so the divider stays
// straight. Hover and press come from usePress.
const MenuRow = ({
  href,
  label,
  current,
  onSelect,
}: {
  href: string;
  label: string;
  // The section in view: a faint highlight.
  current: boolean;
  onSelect: () => void;
}) => {
  const press = usePress();
  return (
    <Link
      href={href}
      onClick={onSelect}
      aria-current={current ? "true" : undefined}
      {...press}
      className={`${PRESSABLE} group relative flex h-12 items-center gap-1 border-b-[0.5px] border-[#30445a] py-2.5 pr-2 pl-4 text-sm leading-4 font-bold text-white before:pointer-events-none before:absolute before:inset-0 before:rounded-[4px] before:transition-colors focus-visible:outline-2 focus-visible:outline-white aria-[current=true]:before:bg-white/5 data-hovered:before:bg-white/10 data-pressed:before:bg-white/15`}
    >
      <span className="relative min-w-0 flex-1">{label}</span>
      <Image
        src="/images/navbar/angle-right-small.svg"
        alt=""
        width={20}
        height={20}
        className="relative shrink-0 transition-transform group-data-hovered:translate-x-0.5 group-data-pressed:translate-x-0.5"
      />
    </Link>
  );
};

// "Request a quote" and "Call", under the links.
const MenuActions = ({
  quoteHref,
  quoteLabel,
  callLabel,
  onSelect,
}: {
  quoteHref: string;
  quoteLabel: string;
  callLabel: string;
  onSelect: () => void;
}) => {
  const quotePress = usePress();
  const callPress = usePress();
  return (
    <div className="mt-6 flex flex-col gap-2.5">
      <Link
        href={quoteHref}
        onClick={onSelect}
        {...quotePress}
        className={`${MENU_BUTTON} ${PRESSABLE} bg-white text-[#2565b3] [text-shadow:0px_0.5px_4px_#0000001f] data-hovered:bg-[#eef4fb] data-pressed:bg-[#d6e4f5]`}
      >
        {quoteLabel}
      </Link>
      <a href={PHONE_HREF} {...callPress} className={`${MENU_BUTTON} ${PRESSABLE} group text-white`}>
        {/* Figma's "glass" fill: #171717 added on top (plus-lighter). */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[#171717] mix-blend-plus-lighter transition-colors group-data-hovered:bg-[#2c2c2c] group-data-pressed:bg-[#383838]"
        />
        <Image
          src="/images/navbar/phone.svg"
          alt=""
          width={20}
          height={20}
          className="relative shrink-0"
        />
        <span className="relative">{callLabel}</span>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_#30435c]"
        />
      </a>
    </div>
  );
};

// The languages, with their flags, in the order and with the names of the
// Figma menu.
const LANGUAGE_OPTIONS: { value: Language; name: string; flag: string }[] = [
  { value: "en", name: "English", flag: "/images/navbar/flags/gb.svg" },
  { value: "km", name: "Khmer", flag: "/images/navbar/flags/kh.svg" },
  { value: "fr", name: "French", flag: "/images/navbar/flags/fr.svg" },
];

// Language dropdown (Figma 37485:32650 and 37485:32831): a 64×36 glass button
// with the current flag and a chevron, and a white menu under it, right
// aligned, 4px below (flag, name, and a tick on the current language).
// Closes on a choice, Escape, or a click outside; the arrow keys move between
// the options.
const LanguageSwitch = ({
  language,
  onChange,
  label,
}: {
  language: Language;
  onChange: (language: Language) => void;
  label: string;
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const current = LANGUAGE_OPTIONS.find((option) => option.value === language) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    // Focus the current language, so the keyboard starts from there.
    listRef.current?.querySelector<HTMLButtonElement>("[aria-current]")?.focus({ preventScroll: true });
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const moveFocus = (event: ReactKeyboardEvent<HTMLUListElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = [...(listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(index + step + items.length) % items.length]?.focus({ preventScroll: true });
  };

  const choose = (value: Language) => {
    setOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
    if (value !== language) onChange(value);
  };

  return (
    <div ref={rootRef} className="relative shrink-0">
      {/* Glass on dark: Figma adds #171717 (plus-lighter) over the bar, about
          a 9% white veil; the edge is the flat version of its inner shadows. */}
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${label}: ${current.name}`}
        aria-expanded={open}
        aria-controls="language-menu"
        onClick={() => setOpen((value) => !value)}
        className="flex h-[calc(36*var(--u))] shrink-0 items-center gap-[calc(8*var(--u))] rounded-[2px] bg-white/[0.09] p-[calc(8*var(--u))] shadow-[0px_0px_2px_0px_#0000001a,0px_1px_8px_0px_#0000001a,inset_0_0_0_0.6px_#ffffff40,inset_0_1px_0_#ffffff33] backdrop-blur-[6px] transition-colors hover:bg-white/[0.16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Image src={current.flag} alt="" width={20} height={20} className="size-[calc(20*var(--u))]" />
        {/* Figma's angle-up-small, shown pointing up while the menu is open. */}
        <Image
          src="/images/navbar/angle-up-small.svg"
          alt=""
          width={20}
          height={20}
          className={`size-[calc(20*var(--u))] transition-transform duration-300 ${open ? "" : "rotate-180"}`}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id="language-menu"
          aria-label={label}
          onKeyDown={moveFocus}
          className="menu-in pointer-events-auto absolute top-[calc(100%+calc(4*var(--u)))] right-0 z-10 w-[calc(133*var(--u))] rounded-[4px] bg-white p-[calc(4*var(--u))] shadow-[0px_8px_24px_0px_#00000033]"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const active = option.value === language;
            return (
              <li key={option.value}>
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => choose(option.value)}
                  className="flex h-[calc(36*var(--u))] w-full items-center gap-[calc(8*var(--u))] p-[calc(8*var(--u))] text-left text-[length:calc(14*var(--u))] leading-[calc(16*var(--u))] font-medium text-[#2565b3] [text-shadow:0px_0.5px_4px_#0000001f] transition-colors hover:bg-[#eef4fb] focus-visible:bg-[#eef4fb] focus-visible:outline-none"
                >
                  <Image src={option.flag} alt="" width={20} height={20} className="size-[calc(20*var(--u))] shrink-0" />
                  <span className="flex-1">{option.name}</span>
                  {active && (
                    <Image
                      src="/images/navbar/check.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="size-[calc(20*var(--u))] shrink-0"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

const QuoteButton = ({ href, label }: { href: string; label: string }) => (
  <Link
    href={href}
    className="lift flex h-[calc(36*var(--u))] min-w-[calc(137*var(--u))] shrink-0 items-center justify-center rounded-[2px] bg-[#fbfbfb] px-[calc(14*var(--u))] py-[calc(8*var(--u))] text-[length:calc(14*var(--u))] leading-[calc(16*var(--u))] font-medium whitespace-nowrap text-[#2565b3] [text-shadow:0px_0.5px_4px_#0000001f] hover:bg-white"
  >
    {label}
  </Link>
);
