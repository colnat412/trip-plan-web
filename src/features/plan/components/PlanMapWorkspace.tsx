'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';

// Reserve the fading edge when fitting stops so markers remain easy to see.
const MAP_FADE_INSET = 24;

/** Desktop splits the map and itinerary; mobile keeps the compact map above it. */
interface PlanMapWorkspaceProps {
  map: (bottomInset: number) => ReactNode;
  navigation: ReactNode;
  children: ReactNode;
}

export default function PlanMapWorkspace({ map, navigation, children }: PlanMapWorkspaceProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 0, md: 2 }, flex: '1 1 0', minWidth: 0, minHeight: 0, overflow: 'hidden' }}>
      <Box sx={(theme) => ({
        position: 'relative', isolation: 'isolate', zIndex: 0, overflow: 'hidden',
        borderRadius: { xs: 0, md: 'var(--app-radius-card)' },
        height: { xs: 'clamp(120px, 22dvh, 190px)', md: 'auto' },
        flex: { xs: '0 0 auto', md: '0.85 1 0' }, minWidth: 0, minHeight: 0,
        '&::after': {
          content: '""', position: 'absolute', insetInline: 0, bottom: 0, height: 24,
          zIndex: 2, pointerEvents: 'none',
          display: { xs: 'block', md: 'none' },
          background: `linear-gradient(to bottom, transparent, var(--app-page-surface, ${(theme.vars?.palette ?? theme.palette).background.default}))`,
        },
        '@media (prefers-reduced-transparency: reduce), (forced-colors: active)': {
          '&::after': { display: 'none' },
        },
      })}>{map(MAP_FADE_INSET)}</Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0, minHeight: 0, flex: '1.15 1 0', overflow: 'hidden' }}>
        {navigation && <Box sx={{ flexShrink: 0, minWidth: 0, px: { xs: 0, md: 1 } }}>{navigation}</Box>}
        {children}
      </Box>
    </Box>
  );
}
