import { useLayoutEffect, type RefObject } from 'react';

const MIN_FIT = 0.55;
const STEPS = 8;

/**
 * Shrinks the content of a fixed-height box until it fits, so a screen never
 * scrolls. Sets the CSS variable --fit (1 = full size) on the element; the CSS
 * scales every size by it. Runs after every render (answers, hints and the
 * message can change the height), on resize and once the fonts have loaded.
 */
export function useFitToHeight(ref: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fits = (value: number) => {
      el.style.setProperty('--fit', String(value));
      return el.scrollHeight <= el.clientHeight + 1;
    };
    const fit = () => {
      if (fits(1)) return;
      // Binary search for the largest value that still fits.
      let lo = MIN_FIT;
      let hi = 1;
      for (let i = 0; i < STEPS; i++) {
        const mid = (lo + hi) / 2;
        if (fits(mid)) lo = mid;
        else hi = mid;
      }
      fits(lo);
    };

    fit();
    let active = true;
    void document.fonts.ready.then(() => {
      if (active) fit();
    });
    window.addEventListener('resize', fit);
    return () => {
      active = false;
      window.removeEventListener('resize', fit);
    };
  });
}
