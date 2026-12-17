'use client';

import { useEffect, type RefObject } from 'react';

interface TimelineMapHighlightOptions {
  listRef: RefObject<HTMLElement | null>;
  activityId?: string;
  sequence?: number;
}

const useTimelineMapHighlight = ({ listRef, activityId, sequence }: TimelineMapHighlightOptions) => {
  useEffect(() => {
    if (!activityId) return;
    let animation: Animation | undefined;
    const frame = requestAnimationFrame(() => {
      const row = Array.from(listRef.current?.querySelectorAll<HTMLElement>('[data-plan-activity]') ?? [])
        .find(element => element.dataset.planActivity === activityId);
      const scrollRoot = row?.closest<HTMLElement>('[data-plan-timeline-scroll]');
      const card = row?.querySelector<HTMLElement>('[data-app-surface="card"]');
      if (!row || !scrollRoot || !card) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollRoot.scrollTo({ top: scrollRoot.scrollTop + row.getBoundingClientRect().top - scrollRoot.getBoundingClientRect().top - 16,
        behavior: reduced ? 'instant' : 'smooth' });
      const accent = 'var(--mui-palette-primary-main)';
      animation = card.animate([
        { transform: 'scale(1)', outline: `0px solid ${accent}`, outlineOffset: '-2px' },
        { transform: reduced ? 'scale(1)' : 'scale(1.012)', outline: `2px solid ${accent}`, outlineOffset: '-2px', offset: 0.3 },
        { transform: 'scale(1)', outline: `2px solid ${accent}`, outlineOffset: '-2px', offset: 0.65 },
        { transform: 'scale(1)', outline: `0px solid ${accent}`, outlineOffset: '-2px' },
      ], { duration: reduced ? 900 : 1200, delay: reduced ? 0 : 250, easing: 'ease-out' });
    });
    return () => { cancelAnimationFrame(frame); animation?.cancel(); };
  }, [listRef, activityId, sequence]);
};

export default useTimelineMapHighlight;
