'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { Box, ButtonBase, Collapse, Stack, Typography, useMediaQuery } from '@mui/material';
import LuggageOutlinedIcon from '@mui/icons-material/LuggageOutlined';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import { interactionTransition } from '@/base/theme/interactions';
import { useTranslations } from 'next-intl';
import { useAppNavigation } from '@/base/providers/AppNavigationProvider';
import { useTripContext } from '@/features/trip/context/TripContext';
import AppBrand from './AppBrand';
import AppNavigationLink from './AppNavigationLink';
import { APP_NAVIGATION_ITEMS, DESKTOP_NAV_BREAKPOINT, isAppNavigationActive } from './navigation/config';
import { TRIP_WORKSPACE_ITEMS } from './navigation/trip-workspace';

/** Desktop gets a persistent navigation column; mobile keeps its existing dock. */
export default function AppDesktopSidebar() {
  const t = useTranslations('navigation');
  const workspace = useTranslations('tripWorkspace');
  const { pathname } = useAppNavigation();
  const { activeTrip } = useTripContext();
  const [collapsedTripId, setCollapsedTripId] = useState<string | null>(null);
  const workspaceId = useId();
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const workspaceOpen = collapsedTripId !== String(activeTrip?.id);
  const profile = APP_NAVIGATION_ITEMS.find(item => item.id === 'profile');
  return <Box component="aside" sx={theme => ({
    display: 'none',
    [theme.breakpoints.up(DESKTOP_NAV_BREAKPOINT)]: { display: 'flex' },
    flexDirection: 'column', width: 216, height: '100%', flexShrink: 0,
    bgcolor: 'background.paper', borderRight: 1, borderColor: 'divider',
    px: 1.5, py: 2, gap: 2, minHeight: 0,
  })}>
    <Box component={Link} href="/overview" aria-label={t('homeLink')}
      sx={{ display: 'flex', minHeight: 44, alignItems: 'center', px: 1,
        borderRadius: 'var(--app-radius-control)', '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main' } }}>
      <AppBrand wordmarkOnly showTag={false} />
    </Box>
    <Stack component="nav" aria-label={t('main')} spacing={0.5} sx={{ flex: 1, minHeight: 0, overflowY: 'auto', py: 0.5 }}>
      {APP_NAVIGATION_ITEMS.filter(item => item.id !== 'profile').map(item =>
        <AppNavigationLink key={item.id} item={item} expanded active={isAppNavigationActive(pathname, item)} />)}
      {activeTrip && <Stack spacing={0.5} sx={{ pt: 1.5, gap: 0.5 }}>
        <ButtonBase type="button" aria-expanded={workspaceOpen} aria-controls={workspaceId}
          onClick={() => setCollapsedTripId(workspaceOpen ? String(activeTrip.id) : null)}
          sx={{ display: 'flex', alignItems: 'center', gap: 1, minHeight: 44, minWidth: 0, px: 1.5,
            color: 'text.primary', borderRadius: 'var(--app-radius-small)', textAlign: 'left',
            '&:hover': { bgcolor: 'action.hover' },
            '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 } }}>
          <LuggageOutlinedIcon sx={{ fontSize: 20, flexShrink: 0 }} />
          <Typography noWrap title={activeTrip.name} sx={{ flex: 1, minWidth: 0, fontSize: 14, fontWeight: 700 }}>{activeTrip.name}</Typography>
          <KeyboardArrowDownRoundedIcon sx={theme => ({ fontSize: 18, flexShrink: 0,
            transform: workspaceOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            ...interactionTransition(theme, ['transform']) })} />
        </ButtonBase>
        <Collapse id={workspaceId} in={workspaceOpen} timeout={reducedMotion ? 0 : 200} unmountOnExit inert={!workspaceOpen}>
        <Stack spacing={0.5} sx={{ minWidth: 0 }}>
        {TRIP_WORKSPACE_ITEMS.map(item => <AppNavigationLink key={item.id} item={item} expanded nested label={workspace(item.labelKey)}
          href={`${item.href}?tripId=${encodeURIComponent(String(activeTrip.id))}`}
          active={isAppNavigationActive(pathname, item)} />)}
        </Stack>
        </Collapse>
      </Stack>}
    </Stack>
    {profile && <Box sx={{ pt: 1 }}>
      <AppNavigationLink item={profile} expanded active={isAppNavigationActive(pathname, profile)} />
    </Box>}
  </Box>;
}
