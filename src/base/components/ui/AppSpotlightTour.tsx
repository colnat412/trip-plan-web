'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Box, Modal, Popper, Stack, Typography } from '@mui/material';
import AppButton from './AppButton';
import AppCard from './AppCard';
import useMobileOverlayBack from '@/base/hooks/use-mobile-overlay-back';
import { findSpotlightTarget } from '@/base/utils/spotlight-target';

export interface SpotlightStep {
  target: string;
  fallbackTarget?: string;
  title: string;
  description: string;
  fallbackDescription?: string;
}

interface Props {
  steps: readonly SpotlightStep[];
  onStart?: () => void;
  onFinish: () => void;
  skipLabel: string;
  nextLabel: string;
  finishLabel: string;
  progressLabel: (current: number, total: number) => string;
}

interface TargetPosition { rect: DOMRect; target: string }

/** Keep a cutout over the actual control, without cloning or activating it. */
export default function AppSpotlightTour({ steps, onStart, onFinish, skipLabel, nextLabel, finishLabel, progressLabel }: Props) {
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState<TargetPosition | null>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const started = useRef(false);
  const id = useId();
  const maskId = `spotlight-${id.replace(/[^a-zA-Z0-9-]/g, '')}`;
  const step = steps[index];

  useEffect(() => {
    if (!step) return;
    let frame = 0;
    let observed: HTMLElement | null = null;
    const resize = new ResizeObserver(() => schedule());
    const measure = () => {
      frame = 0;
      const found = findSpotlightTarget([step.target, step.fallbackTarget]);
      const element = found?.element ?? null;
      if (observed !== element) {
        if (observed) resize.unobserve(observed);
        if (element) resize.observe(element);
        observed = element;
      }
      setPosition(previous => previous?.target === found?.target
        && previous?.rect.x === found?.rect.x && previous?.rect.y === found?.rect.y
        && previous?.rect.width === found?.rect.width && previous?.rect.height === found?.rect.height ? previous : found);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    // Navigation may mount after the profile/trip queries finish.
    const mutation = new MutationObserver(schedule);
    mutation.observe(document.body, { childList: true, subtree: true, attributes: true,
      attributeFilter: ['class', 'style', 'hidden', 'data-guide'] });
    window.addEventListener('resize', schedule);
    window.addEventListener('scroll', schedule, true);
    window.visualViewport?.addEventListener('resize', schedule);
    window.visualViewport?.addEventListener('scroll', schedule);
    // Follow the existing navigation animations until their final position.
    document.addEventListener('transitionend', schedule, true);
    schedule();
    return () => {
      cancelAnimationFrame(frame); resize.disconnect(); mutation.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scroll', schedule, true);
      window.visualViewport?.removeEventListener('resize', schedule);
      window.visualViewport?.removeEventListener('scroll', schedule);
      document.removeEventListener('transitionend', schedule, true);
    };
  }, [step]);

  // Keep one modal/history entry while the next target is measured on the next frame.
  const visible = Boolean(step && position);
  useEffect(() => {
    if (!visible || started.current) return;
    started.current = true;
    onStart?.();
  }, [visible, onStart]);
  useMobileOverlayBack(visible, () => { onFinish(); return true; });
  useEffect(() => { if (visible) nextRef.current?.focus(); }, [index, visible]);
  if (!step || !position || !visible) return null;
  const { rect } = position;
  const anchor = { getBoundingClientRect: () => rect };

  return <Modal open hideBackdrop onClose={onFinish} aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}>
    <Box role="dialog" aria-modal="true" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}
      tabIndex={-1} sx={{ position: 'fixed', inset: 0, outline: 'none' }}>
      <Box component="svg" aria-hidden="true" width="100%" height="100%" sx={{ position: 'absolute', inset: 0 }}>
        <defs><mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect width="100%" height="100%" fill="white" />
          <rect x={rect.x - 6} y={rect.y - 6} width={rect.width + 12} height={rect.height + 12} style={{ rx: 'var(--app-radius-control)' }} fill="black" />
        </mask></defs>
        <rect width="100%" height="100%" fill="rgba(0, 0, 0, 0.62)" mask={`url(#${maskId})`} />
      </Box>
      <Box aria-hidden sx={{ position: 'fixed', top: rect.y - 6, left: rect.x - 6,
        width: rect.width + 12, height: rect.height + 12, borderRadius: 'var(--app-radius-control)',
        border: '2px solid', borderColor: 'primary.light', pointerEvents: 'none',
        '@media (forced-colors: active)': { borderColor: 'Highlight' },
      }} />
      <Popper open anchorEl={anchor} placement="bottom" disablePortal modifiers={[
        { name: 'offset', options: { offset: [0, 18] } },
        { name: 'flip', options: { fallbackPlacements: ['top', 'right', 'left'], padding: 16 } },
        { name: 'preventOverflow', options: { padding: 16 } },
      ]} sx={{ zIndex: 1, width: 360, maxWidth: 'calc(100vw - 32px)' }}>
        <AppCard sx={{ borderRadius: 'var(--app-radius-card)', maxHeight: 'calc(100dvh - 48px)', overflowY: 'auto' }}>
          <Stack spacing={1.5}>
            <Typography variant="caption" color="text.secondary">{progressLabel(index + 1, steps.length)}</Typography>
            <Typography id={`${id}-title`} component="h2" sx={{ fontSize: 18, fontWeight: 700 }} aria-live="polite">{step.title}</Typography>
            <Typography id={`${id}-description`} sx={{ fontSize: 14, lineHeight: 1.7 }}>
              {position.target === step.fallbackTarget ? step.fallbackDescription ?? step.description : step.description}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ justifyContent: 'space-between' }}>
              <AppButton intent="text" onClick={onFinish}>{skipLabel}</AppButton>
              <AppButton ref={nextRef} onClick={() => { if (index === steps.length - 1) onFinish(); else setIndex(value => value + 1); }}>
                {index === steps.length - 1 ? finishLabel : nextLabel}
              </AppButton>
            </Stack>
          </Stack>
        </AppCard>
      </Popper>
    </Box>
  </Modal>;
}
