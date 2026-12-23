'use client';

import { useRef, useState } from 'react';
import { Box, ButtonBase, Tooltip } from '@mui/material';
import { useTranslations } from 'next-intl';
import AppMascot from '@/base/components/ui/AppMascot';
import { DESKTOP_NAV_BREAKPOINT } from '@/base/components/layout/navigation/config';

type Position = { x: number; y: number };
const LAUNCHER_SIZE = 60;
const clamp = (value: number) => Math.max(0, Math.min(1, value));

export default function AssistantLauncher({ onOpen }: { onOpen: () => void }) {
  const t = useTranslations('assistant');
  const bounds = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null);
  const moved = useRef(false);
  const [position, setPosition] = useState<Position | null>(null);
  return <Box ref={bounds} sx={theme => ({
    position: 'fixed', pointerEvents: 'none', zIndex: theme.zIndex.appBar,
    top: 'calc(env(safe-area-inset-top, 0px) + 8px)',
    bottom: 'calc(var(--app-bottom-navigation-space, 0px) + 8px)',
    left: 'max(12px, env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))',
    right: 'max(12px, env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))',
    [theme.breakpoints.up(DESKTOP_NAV_BREAKPOINT)]: {
      right: 'max(16px, env(safe-area-inset-right, 0px))',
      bottom: 'calc(80px + env(safe-area-inset-bottom, 0px))',
    },
  })}>
    <Tooltip title={t('title')} disableTouchListener>
      <ButtonBase data-liquid-skip aria-label={t('title')} aria-haspopup="dialog"
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          const rect = event.currentTarget.getBoundingClientRect();
          moved.current = false;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => {
          const start = drag.current;
          if (!start || start.id !== event.pointerId || !bounds.current) return;
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (!moved.current && Math.hypot(dx, dy) < 6) return;
          moved.current = true;
          const area = bounds.current.getBoundingClientRect();
          setPosition({
            x: clamp((start.left + dx - area.left) / Math.max(1, area.width - LAUNCHER_SIZE)),
            y: clamp((start.top + dy - area.top) / Math.max(1, area.height - LAUNCHER_SIZE)),
          });
        }}
        onLostPointerCapture={event => {
          if (drag.current?.id !== event.pointerId) return;
          drag.current = null;
          if (!moved.current || !bounds.current) return;
          const area = bounds.current.getBoundingClientRect();
          const width = Math.max(0, area.width - event.currentTarget.offsetWidth);
          const height = Math.max(0, area.height - event.currentTarget.offsetHeight);
          setPosition(current => {
            if (!current) return null;
            const { x, y } = current;
            const horizontalDistance = Math.min(x, 1 - x) * width;
            const verticalDistance = Math.min(y, 1 - y) * height;
            return horizontalDistance <= verticalDistance
              ? { x: Math.round(x), y }
              : { x, y: Math.round(y) };
          });
        }}
        onClick={event => { if (!moved.current || event.detail === 0) onOpen(); }}
        sx={theme => ({
          position: 'absolute', pointerEvents: 'auto', touchAction: 'none', cursor: 'grab',
          '&:active': { cursor: 'grabbing' }, borderRadius: '50%',
          width: LAUNCHER_SIZE, height: LAUNCHER_SIZE, bgcolor: 'background.paper',
          boxShadow: theme.shadows[3],
          '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main' },
          ...(position ? {
            left: `calc((100% - ${LAUNCHER_SIZE}px) * ${position.x})`,
            top: `calc((100% - ${LAUNCHER_SIZE}px) * ${position.y})`,
          } : {
            bottom: 0, right: 'max(0px, (100% - 400px) / 2)',
            [theme.breakpoints.up(DESKTOP_NAV_BREAKPOINT)]: { right: 0 },
          }),
        })}>
        <AppMascot size={48} />
      </ButtonBase>
    </Tooltip>
  </Box>;
}
