'use client';

import { useEffect, useMemo, useState, type RefObject } from 'react';
import { usePress, useRefraction } from '@zakisheriff/liquid-glass';
import './liquid-glass-materials.css';

interface MaterialTarget { id: number; element: HTMLElement; lens: boolean; raised: boolean; tab: boolean; pressTarget: HTMLElement | null; disabled: boolean }
interface LiquidGlassMaterialsProps { scope: RefObject<HTMLDivElement | null>; active: boolean; materialTheme: 'light' | 'dark' }

// Enhance existing MUI controls in place. Nothing rendered here adds a DOM
// wrapper, changes component geometry or replaces its events/links.
function MaterialBinding({ element, lens, raised, tab, pressTarget, disabled }: MaterialTarget) {
  const ref = useMemo(() => ({ current: element }), [element]);
  const pressRef = useMemo(() => ({ current: pressTarget }), [pressTarget]);
  useEffect(() => {
    const hadClass = element.classList.contains('lg-glass');
    const previousPosition = element.style.getPropertyValue('--app-liquid-position');
    const position = getComputedStyle(element).position;
    element.style.setProperty('--app-liquid-position', ['absolute', 'fixed', 'sticky'].includes(position) ? position : 'relative');
    element.setAttribute('data-vivu-material-bound', '');
    element.classList.add('lg-glass', 'vivu-liquid-material');
    return () => {
      if (!hadClass) element.classList.remove('lg-glass');
      element.classList.remove('vivu-liquid-material');
      element.removeAttribute('data-vivu-material-bound');
      if (previousPosition) element.style.setProperty('--app-liquid-position', previousPosition);
      else element.style.removeProperty('--app-liquid-position');
    };
  }, [element]);
  useRefraction(ref, tab ? { kind: 'surface', strength: 0.55, dispersion: 0.15 } : raised
    ? { kind: 'lens', zoom: 1.08, dispersion: 1, stretch: 1 }
    : lens ? { kind: 'lens', zoom: 1.3, dispersion: 1 } : { kind: 'surface' });
  usePress(pressRef, { disabled: !pressTarget || disabled });
  return null;
}

const surfaceSelector = [
  '[data-liquid-region="header"] .MuiIconButton-root',
  '[data-liquid-surface="trip"]',
  '[data-liquid-region="days"] button',
  '[data-liquid-region="plan-actions"] button',
  '[data-liquid-surface="navigation"]',
  '[data-liquid-surface="fab"]',
  '[data-activity-time]',
  '[data-liquid-region="map"] .maplibregl-ctrl-group',
  '.MuiButton-root',
  '.MuiIconButton-root',
  '.MuiChip-clickable',
  '.MuiToggleButton-root',
  '.MuiInputBase-root',
].join(',');

const overlaySelector = '.MuiPopover-paper, .MuiDialog-paper, .MuiAutocomplete-paper';
const standaloneOverlaySelector = '[data-liquid-popover="trip-switcher"] .MuiPopover-paper, .MuiPopover-paper[data-liquid-popover="liquid"], .MuiDialog-paper[data-liquid-dialog]';

export default function LiquidGlassMaterials({ scope, active, materialTheme }: LiquidGlassMaterialsProps) {
  const [targets, setTargets] = useState<MaterialTarget[]>([]);
  useEffect(() => {
    if (!scope.current) return;
    const root = scope.current;
    const body = root.ownerDocument.body;
    const overlayThemes = new Map<HTMLElement, string | null>();
    const releaseOverlay = (paper: HTMLElement) => {
      paper.removeAttribute('data-vivu-liquid-overlay');
      const previousTheme = overlayThemes.get(paper);
      if (previousTheme == null) paper.removeAttribute('data-theme');
      else paper.setAttribute('data-theme', previousTheme);
      overlayThemes.delete(paper);
    };
    const collect = () => {
      // MUI portals live outside the workspace DOM. Outside the workspace,
      // only enhance the trip switcher and dialogs that explicitly opt in.
      const overlays = Array.from(body.querySelectorAll<HTMLElement>(active ? overlaySelector : standaloneOverlaySelector))
        .filter(paper => !root.contains(paper) && !paper.closest('[data-liquid-skip]'));
      const currentOverlays = new Set(overlays);
      overlayThemes.forEach((_, paper) => { if (!currentOverlays.has(paper)) releaseOverlay(paper); });
      overlays.forEach(paper => {
        if (!overlayThemes.has(paper)) overlayThemes.set(paper, paper.getAttribute('data-theme'));
        paper.setAttribute('data-vivu-liquid-overlay', '');
        paper.setAttribute('data-theme', materialTheme);
      });
      // A feature can opt in a group of controls without extending glass across its page.
      const roots = active ? [root, ...overlays] : [...root.querySelectorAll<HTMLElement>('[data-vivu-liquid]'), ...overlays];
      // React can replace a MUI className when selected/disabled state changes.
      roots.flatMap(region => [region, ...region.querySelectorAll<HTMLElement>('[data-vivu-material-bound]')]).forEach(element => {
        if (!element.hasAttribute('data-vivu-material-bound')) return;
        if (!element.classList.contains('lg-glass') || !element.classList.contains('vivu-liquid-material')) {
          element.classList.add('lg-glass', 'vivu-liquid-material');
        }
      });
      const elements = new Set(roots.flatMap(region => Array.from(region.querySelectorAll<HTMLElement>(surfaceSelector))));
      overlays.forEach(paper => {
        // Fullscreen forms have no page backdrop to refract; their controls do.
        if (!paper.classList.contains('MuiDialog-paperFullScreen')) elements.add(paper);
      });
      // Segments share one moving fill. Individual refractive layers would
      // filter that fill again and create a stacking context above it.
      const next = Array.from(elements).filter(element => !element.matches('[data-segment], .MuiInputBase-root.Mui-disabled') && !element.closest('[data-liquid-skip]') &&
        !element.matches('[aria-roledescription="sortable"], [aria-roledescription="draggable"]')).map(element => {
        // The time capsule is 24px tall inside its existing 44px button.
        // Refract the visible capsule; let the original button own the press.
        const inList = element.closest('[role="listbox"], [role="menu"], [data-liquid-list]');
        const pressTarget = inList ? null : element.matches('button, a, [role="button"]') ? element : element.closest<HTMLElement>('button, a');
        return {
          id: idFor(element),
          element,
          lens: element.classList.contains('maplibregl-ctrl-group'),
          raised: element.matches('[data-liquid-surface="navigation"], [data-liquid-surface="fab"], [data-liquid-surface="notification"], [data-activity-time]'),
          tab: element.matches('[data-segment], [data-liquid-region="days"] button'),
          pressTarget,
          disabled: (pressTarget ?? element).matches(':disabled, [aria-disabled="true"]'),
        };
      });
      setTargets(previous => next.length === previous.length && next.every((target, index) =>
        target.element === previous[index].element && target.pressTarget === previous[index].pressTarget && target.disabled === previous[index].disabled)
        ? previous : next);
    };
    // Batch streamed data, day changes and portalled dock actions into one frame.
    let frame = requestAnimationFrame(collect);
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(collect);
    });
    observer.observe(body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled', 'aria-disabled'] });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      Array.from(overlayThemes.keys()).forEach(releaseOverlay);
    };
  }, [active, scope, materialTheme]);

  return targets.filter(target => active || target.element.closest(`[data-vivu-liquid], ${standaloneOverlaySelector}`))
    .map(target => <MaterialBinding key={target.id} {...target} />);
}

const targetIds = new WeakMap<HTMLElement, number>();
let nextId = 0;
function idFor(element: HTMLElement) {
  let id = targetIds.get(element);
  if (id === undefined) { id = ++nextId; targetIds.set(element, id); }
  return id;
}
