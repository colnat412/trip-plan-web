'use client';

import Link from 'next/link';
import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useAppNavigation } from '@/base/providers/AppNavigationProvider';
import { useTripContext } from '@/features/trip/context/TripContext';
import { formatDateRange } from '@/base/utils';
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
      <AppBrand showTag={false} />
    </Box>
    <Stack component="nav" aria-label={t('main')} spacing={0.5} sx={{ flex: 1, minHeight: 0, overflowY: 'auto', py: 0.5 }}>
      {APP_NAVIGATION_ITEMS.filter(item => item.id !== 'profile').map(item =>
        <AppNavigationLink key={item.id} item={item} expanded active={isAppNavigationActive(pathname, item)} />)}
      {activeTrip && <Stack spacing={0.5} sx={{ pt: 1.5, gap: 0.5 }}>
        <Stack spacing={0.5} sx={{ px: 1.5, py: 1, minWidth: 0 }}>
          <Typography noWrap title={activeTrip.name} sx={{ fontSize: 13, fontWeight: 600 }}>{activeTrip.name}</Typography>
          <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>{formatDateRange(activeTrip.startDate, activeTrip.endDate)}</Typography>
        </Stack>
        {TRIP_WORKSPACE_ITEMS.map(item => <AppNavigationLink key={item.id} item={item} expanded label={workspace(item.labelKey)}
          href={`${item.href}?tripId=${encodeURIComponent(String(activeTrip.id))}`}
          active={isAppNavigationActive(pathname, item)} />)}
      </Stack>}
    </Stack>
    {profile && <Box sx={{ pt: 1 }}>
      <AppNavigationLink item={profile} expanded active={isAppNavigationActive(pathname, profile)} />
    </Box>}
  </Box>;
}
