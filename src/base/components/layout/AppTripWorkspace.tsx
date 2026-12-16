'use client';

import { type ReactNode, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Box } from '@mui/material';
import { useTripContext } from '@/features/trip/context/TripContext';
import { AppLoadingState, AppErrorState } from '@/base/components/ui';
import AppRouteTabs from '../ui/AppRouteTabs';
import AppTabSection from './AppTabSection';
import AppTripWorkspaceHeader from './AppTripWorkspaceHeader';
import { DESKTOP_NAV_BREAKPOINT } from './navigation/config';
import { TRIP_WORKSPACE_ITEMS } from './navigation/trip-workspace';
import { tripTabButtonSx } from '@/base/theme/control-density';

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
    navigationSx={{ '--app-radius-segmented': 'var(--app-radius-pill)', pb: 0.5 }} navigation={<>
    <AppTripWorkspaceHeader />
    <Box sx={theme => ({ [theme.breakpoints.up(DESKTOP_NAV_BREAKPOINT)]: { display: 'none' } })}>
      <AppRouteTabs pill active={pathname} label={t('navigation')} surface="transparent"
        buttonSx={tripTabButtonSx}
        items={TRIP_WORKSPACE_ITEMS.map(({ id, href, labelKey, icon }) => ({ id: href, href: tripId ? `${href}?tripId=${encodeURIComponent(tripId)}` : href, label: t(labelKey), icon, guideTarget: `nav-${id}` }))} />
    </Box>
  </>}>
    {waiting ? workspaceError ? <AppErrorState status={workspaceError.status} onRetry={() => refetchTrips()} /> : <AppLoadingState /> : children}
  </AppTabSection>;
};
export default AppTripWorkspace;
