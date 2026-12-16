import type Lenis from "lenis";

/**
 * Scrolls cleanly to the top of the viewport using Lenis when available,
 * falling back to native scrolling otherwise.
 */
export function scrollPageToTop(
  lenis: Lenis | undefined,
  immediate = false,
): void {
  if (immediate) {
    lenis?.reset();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    lenis?.scrollTo(0, { immediate: true, force: true });
    return;
  }

  if (lenis) {
    lenis.scrollTo(0);
    return;
  }

  window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
}

/**
 * Scrolls cleanly to a section element by ID using Lenis when available,
 * respecting the element's CSS scroll-margin-top offset.
 */
export function scrollToSectionId(
  lenis: Lenis | undefined,
  targetId: string,
): boolean {
  const target = document.getElementById(targetId);
  if (!target) return false;

  if (lenis) {
    const scrollMarginTop =
      Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
    lenis.scrollTo(target, { offset: -scrollMarginTop });
    return true;
  }

  target.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}
