export interface SpotlightTarget { rect: DOMRect; target: string; element: HTMLElement }

/** CSS can mount both navs at once; only point at a control visible in this viewport. */
export function findSpotlightTarget(targets: readonly (string | undefined)[]): SpotlightTarget | null {
  for (const target of targets) {
    if (!target) continue;
    for (const element of document.querySelectorAll<HTMLElement>(`[data-guide="${CSS.escape(target)}"]`)) {
      const rect = element.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight
        && rect.right > 0 && rect.left < window.innerWidth && getComputedStyle(element).visibility !== 'hidden') {
        return { rect, target, element };
      }
    }
  }
  return null;
}
