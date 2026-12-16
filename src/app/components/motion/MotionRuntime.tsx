"use client";

import { useEffect } from "react";

// The site's motion script: plain browser APIs, no libraries. The effects
// themselves are CSS (src/app/motion.css, which explains the data-*
// markers); this only decides when they play. Mounted once, as the last
// element of the page, so its effect runs after the whole page has hydrated
// (it writes attributes React would otherwise see as mismatches).
//
// 1. Scroll reveals: an IntersectionObserver sets data-in on each marked
//    element the first time it comes into view, then stops watching it.
//    Photos ([data-reveal-photo]) play again each time they come back: once
//    one is fully off screen it is reset, and the next reveal wipes the way
//    the page is scrolling (data-from="top" when it comes in from the top,
//    i.e. scrolling up). Elements added later (e.g. a form step, translated
//    tags) are picked up by a MutationObserver.
// 2. Count-up: [data-count] numbers count from 0 when they come in.
// 3. Hero parallax: [data-parallax] moves at 0.2x the scroll (desktop).

const REVEAL =
  "[data-reveal],[data-reveal-group],[data-reveal-photo],[data-reveal-heading],[data-reveal-draw],[data-count]";

// When the longest reveal (photo settle, 1.6s, plus delays) is surely over.
const DONE_AFTER_MS = 3000;
const COUNT_MS = 1500;
const PARALLAX = 0.2;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Counts the element's number up from 0, easing out. Writes to the existing
// text node and ends on the exact original text.
const countUp = (element: HTMLElement) => {
  const text = element.firstChild;
  if (reducedMotion() || !(text instanceof Text)) return;
  const original = text.data;
  const match = original.match(/^(\D*)(\d+)(\D*)$/);
  if (!match) return;
  const [, before, digits, after] = match;
  const target = Number(digits);

  // Keep the element's width while it counts (no layout shift).
  element.style.width = `${element.getBoundingClientRect().width}px`;
  element.setAttribute("data-counting", "");
  const start = performance.now();
  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / COUNT_MS);
    const eased = 1 - (1 - progress) ** 3;
    text.data = `${before}${Math.round(target * eased)}${after}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      text.data = original;
      element.style.width = "";
      element.removeAttribute("data-counting");
    }
  };
  text.data = `${before}0${after}`;
  requestAnimationFrame(tick);
};

// Numbers each item of a group by its place, for the stagger (--i). Items of
// a nested group belong to that group.
const indexGroup = (group: Element) => {
  let index = 0;
  group.querySelectorAll<HTMLElement>("[data-reveal-item]").forEach((item) => {
    if (item.parentElement?.closest("[data-reveal-group]") === group) {
      item.style.setProperty("--i", String(index++));
    }
  });
};

export const MotionRuntime = () => {
  useEffect(() => {
    const root = document.documentElement;
    // Tells the head script's failsafe that motion is running.
    root.classList.add("motion-ready");

    const timers = new Map<Element, number>();

    // 1. Scroll reveals --------------------------------------------------------
    const show = (element: Element) => {
      element.setAttribute("data-in", "");
      if (element instanceof HTMLElement && element.hasAttribute("data-count")) countUp(element);
      timers.set(
        element,
        window.setTimeout(() => element.setAttribute("data-done", ""), DONE_AFTER_MS),
      );
    };

    const isPhoto = (element: Element) => element.hasAttribute("data-reveal-photo");

    const reveals = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.target.hasAttribute("data-in")) continue;
          // Photos stay watched, to play again (data-from is set when one
          // leaves the screen, below); the rest play once.
          if (!isPhoto(entry.target)) reveals.unobserve(entry.target);
          show(entry.target);
        }
      },
      // Starts a little before the element is fully up from the bottom edge.
      { rootMargin: "0px 0px -7% 0px", threshold: 0.04 },
    );

    // Resets a photo once it is fully off screen (it can't be seen, so the
    // plate comes back without a transition), ready to play again. A photo
    // that left through the top of the screen can only come back from the
    // top, i.e. while scrolling up: data-from="top" makes the plate wipe the
    // other way. (Remembered here rather than measured on the way in, so a
    // fast scroll that jumps over the edge still gets it right.)
    const offScreen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || !entry.target.hasAttribute("data-in")) continue;
        const aboveScreen = entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 0);
        entry.target.setAttribute("data-from", aboveScreen ? "top" : "bottom");
        window.clearTimeout(timers.get(entry.target));
        timers.delete(entry.target);
        entry.target.removeAttribute("data-in");
        entry.target.removeAttribute("data-done");
      }
    });

    const watched = new WeakSet<Element>();
    const watch = (element: Element) => {
      if (watched.has(element) || element.hasAttribute("data-in")) return;
      watched.add(element);
      if (element.hasAttribute("data-reveal-group")) indexGroup(element);
      reveals.observe(element);
      if (isPhoto(element)) offScreen.observe(element);
    };
    const watchWithin = (node: Node) => {
      if (!(node instanceof Element)) return;
      if (node.matches(REVEAL)) watch(node);
      node.querySelectorAll(REVEAL).forEach(watch);
      // New items in a group that is still waiting need their place.
      const group = node.closest("[data-reveal-group]:not([data-in])");
      if (group) indexGroup(group);
    };

    watchWithin(document.body);
    const added = new MutationObserver((records) => {
      for (const record of records) record.addedNodes.forEach(watchWithin);
    });
    added.observe(document.body, { childList: true, subtree: true });

    // 3. Hero parallax (desktop, mouse or trackpad, motion allowed) -----------
    const parallax = document.querySelector<HTMLElement>("[data-parallax]");
    const parallaxQuery = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    const moveParallax = () => {
      frame = 0;
      if (!parallax) return;
      if (!parallaxQuery.matches) {
        parallax.style.translate = "";
        return;
      }
      // Only while the hero can be on screen.
      const y = Math.min(window.scrollY, window.innerHeight * 1.5);
      parallax.style.translate = y > 0 ? `0 ${(y * PARALLAX).toFixed(1)}px` : "";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(moveParallax);
    };
    if (parallax) {
      window.addEventListener("scroll", onScroll, { passive: true });
      parallaxQuery.addEventListener("change", onScroll);
      onScroll();
    }

    return () => {
      reveals.disconnect();
      offScreen.disconnect();
      added.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("scroll", onScroll);
      parallaxQuery.removeEventListener("change", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
};
