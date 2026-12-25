'use client';

import { useRef, useState, type ReactNode } from 'react';
import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import AppSheetHandle from '@/base/components/ui/AppSheetHandle';
import { glassSurface } from '@/base/theme/surfaces';

// Keep markers clear of the map's bottom edge beside the sheet.
const MAP_EDGE_INSET = 24;

/** Desktop splits the map and itinerary; mobile uses a collapsible inline sheet. */
interface PlanMapWorkspaceProps {
  map: (bottomInset: number) => ReactNode;
  navigation: ReactNode;
  children: ReactNode;
  revealKey?: string;
}

type SheetPosition = 'collapsed' | 'normal' | 'expanded';

const PlanMapWorkspace = ({ map, navigation, children, revealKey = '' }: PlanMapWorkspaceProps) => {
  const t = useTranslations('plan');
  const sheetRef = useRef<HTMLDivElement>(null);
  const [sheetState, setSheetState] = useState({ key: revealKey, position: 'normal' as SheetPosition });
  const position = sheetState.position === 'collapsed' && sheetState.key !== revealKey ? 'normal' : sheetState.position;
  const collapsed = position === 'collapsed';
  const setPosition = (next: SheetPosition) => setSheetState({ key: revealKey, position: next });
  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 0, md: 2 }, flex: '1 1 0', minWidth: 0, minHeight: 0, overflow: 'hidden' }}>
      <Box sx={{
        position: 'relative', isolation: 'isolate', zIndex: 0, overflow: 'hidden',
        borderRadius: { xs: 'var(--app-radius-control)', md: 'var(--app-radius-card)' },
        height: { xs: collapsed ? 'auto' : position === 'expanded' ? 0 : 'clamp(120px, 22dvh, 190px)', md: 'auto' },
        visibility: { xs: position === 'expanded' ? 'hidden' : 'visible', md: 'visible' },
        flex: { xs: collapsed ? '1 1 0' : '0 0 auto', md: '0.85 1 0' }, minWidth: 0, minHeight: 0,
      }}>{map(MAP_EDGE_INSET)}</Box>
      <Box ref={sheetRef} data-plan-sheet data-liquid-card="outlined" sx={theme => ({
        ...glassSurface(theme, 'overlay'),
        display: 'flex', flexDirection: 'column', minWidth: 0, minHeight: 0,
        flex: { xs: collapsed ? '0 0 auto' : '1.15 1 0', md: '1.15 1 0' },
        overflow: 'hidden', borderRadius: { xs: 'var(--app-radius-dialog) var(--app-radius-dialog) 0 0', md: 'var(--app-radius-card)' },
        border: 1, borderColor: 'divider',
        pb: { xs: collapsed ? 'var(--app-bottom-navigation-space, 0px)' : 0, md: 0 },
      })}>
        <Box sx={{ display: { xs: 'flex', md: 'none' }, flexShrink: 0 }}>
          <AppSheetHandle targetRef={sheetRef} expanded={!collapsed}
            label={t(collapsed ? 'expandTimeline' : 'collapseTimeline')}
            onDismiss={() => setPosition(position === 'expanded' ? 'normal' : 'collapsed')}
            onExpand={() => setPosition(collapsed ? 'normal' : 'expanded')}
            onActivate={() => setPosition(collapsed ? 'normal' : 'collapsed')} />
        </Box>
        <Box sx={{ display: { xs: collapsed ? 'none' : 'flex', md: 'flex' }, flexDirection: 'column', gap: 1, minHeight: 0, flex: '1 1 0' }}>
        {navigation && <Box sx={{ flexShrink: 0, minWidth: 0, px: 1 }}>{navigation}</Box>}
        {children}
        </Box>
      </Box>
    </Box>
  );
};

export default PlanMapWorkspace;
