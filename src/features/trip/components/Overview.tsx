'use client';

import AppErrorState from '@/base/components/ui/AppErrorState';

import { AppLoadingState, AppPageContainer } from '@/base/components/ui';

import { useCurrentTime } from '@/base/hooks';

import { useTripContext } from '../context/TripContext';
import TemplateLibrary from '@/features/plan-template/components/TemplateLibrary';
import ActiveTripBanner from './overview/ActiveTripBanner';
import OverviewDetails from './overview/OverviewDetails';
import TripCountdown from './overview/TripCountdown';
import OverviewActions from './overview/OverviewActions';
import { Box } from '@mui/material';
import AppTripBar from '@/base/components/layout/AppTripBar';

const Overview = () => {
  const now = useCurrentTime();
  const { trips, activeTrip, isLoading, error, refetchTrips, openCreateTrip } =
    useTripContext();
  const tripHeader = <Box sx={{ display: { xs: 'flex', sm: 'none' }, minWidth: 0 }}><AppTripBar /></Box>;

  if (isLoading) {
    return (
      <AppPageContainer>
        {tripHeader}
        <AppLoadingState />
      </AppPageContainer>
    );
  }
  if (error)
    return (
      <AppPageContainer>
        {tripHeader}
        <AppErrorState status={error.status} onRetry={() => refetchTrips()} />
      </AppPageContainer>
    );
  if (!activeTrip && !trips?.length)
    return (
      <AppPageContainer>
        {tripHeader}
        <OverviewActions onCreateTrip={openCreateTrip} />
        <TemplateLibrary compact />
      </AppPageContainer>
    );
  const currentTrip = activeTrip || trips[0];

  return (
    <AppPageContainer>
      {tripHeader}
      <ActiveTripBanner
        key={currentTrip.id}
        trip={currentTrip}
        compact
        notice={<TripCountdown trip={currentTrip} now={now} />}
      />
      <OverviewDetails
        key={`details-${currentTrip.id}`}
        trip={currentTrip}
        now={now}
      />
    </AppPageContainer>
  );
};

export default Overview;
