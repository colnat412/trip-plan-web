'use client';

import { type ReactNode, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useTripContext } from '@/features/trip/context/TripContext';
import { AppLoadingState, AppErrorState } from '@/base/components/ui';
import AppRouteTabs from '../ui/AppRouteTabs';
import AppTabSection from './AppTabSection';
import { Box } from '@mui/material';
import AppTripWorkspaceHeader from './AppTripWorkspaceHeader';
import { DESKTOP_NAV_BREAKPOINT } from './navigation/config';
import { TRIP_WORKSPACE_ITEMS } from './navigation/trip-workspace';

interface AppTripWorkspaceProps { children: ReactNode }

const AppTripWorkspace = ({ children }: AppTripWorkspaceProps) => {
  const pathname = usePathname();
  const params = useSearchParams();
  const t = useTranslations('tripWorkspace');
  const { activeTrip, selectedTripId, selectTrip, error, selectedTripError, refetchTrips } = useTripContext();
  const requestedTrip = params.get('tripId');
  useEffect(() => { if (requestedTrip) selectTrip(requestedTrip); }, [requestedTrip, selectTrip]);
  const tripId = requestedTrip ?? (activeTrip ? String(activeTrip.id) : null);
  const workspaceError = error ?? (requestedTrip === String(selectedTripId) ? selectedTripError : null);
  const waiting = requestedTrip && String(activeTrip?.id) !== requestedTrip;
  return <AppTabSection contained={pathname === '/notes' || pathname === '/plan'}
    navigationSx={theme => ({ [theme.breakpoints.up(DESKTOP_NAV_BREAKPOINT)]: { display: 'none' } })} navigation={<>
    <Box sx={{ display: { xs: 'flex', sm: 'none' }, flexDirection: 'column', pb: 1.5 }}>
      <AppTripWorkspaceHeader selectable />
    </Box>
    <AppRouteTabs pill active={pathname} label={t('navigation')}
      items={TRIP_WORKSPACE_ITEMS.map(({ id, href, labelKey }) => ({ id: href, href: tripId ? `${href}?tripId=${encodeURIComponent(tripId)}` : href, label: t(labelKey), guideTarget: `nav-${id}` }))} />
  </>}>
    {waiting ? workspaceError ? <AppErrorState status={workspaceError.status} onRetry={() => refetchTrips()} /> : <AppLoadingState /> : children}
  </AppTabSection>;
};
export default AppTripWorkspace;
