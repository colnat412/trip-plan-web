'use client';

import { useState } from 'react';
import { Box, Stack } from '@mui/material';
import { PAGE_SPACING } from '@/base/theme/layout';
import type { Trip } from '../../types';
import PreparationCard from '@/features/preparation/components/PreparationCard';
import TripWorkspaceLinks from './TripWorkspaceLinks';
import TripItineraryPreview from './TripItineraryPreview';
import TripBudgetCard from './TripBudgetCard';
import TemplateLibrary from '@/features/plan-template/components/TemplateLibrary';
import TripPlaceSuggestions from './TripPlaceSuggestions';
import { getTripTiming } from '../../utils/trip-timing';
import ActiveTripBanner from './ActiveTripBanner';
import TripCountdown from './TripCountdown';

interface OverviewDetailsProps { trip: Trip; now: Date | null }

const OverviewDetails = ({ trip, now }: OverviewDetailsProps) => {
  const [planRevision, setPlanRevision] = useState(0);
  const phase = now ? getTripTiming(trip, now).phase : null;
  const showUpcoming = !['COMPLETED', 'CANCELLED', 'DELETED'].includes(trip.status)
    && phase !== 'completed' && phase !== 'cancelled';
  return <Stack useFlexGap sx={{ width: '100%', minWidth: 0, gap: 'inherit' }}>
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: PAGE_SPACING, minWidth: 0 }}>
      <Stack sx={{ flex: '1 1 0', minWidth: 0, gap: 1.5 }}>
        <ActiveTripBanner trip={trip} compact notice={<TripCountdown trip={trip} now={now} />} />
        <TripWorkspaceLinks tripId={trip.id} />
      </Stack>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', flex: '1 1 0', minWidth: 0 }}>
        <TripBudgetCard key={`budget-${trip.id}`} trip={trip} now={now} compact />
      </Box>
    </Box>
    <PreparationCard key={`preparation-${trip.id}`} trip={trip} />
    {showUpcoming && <TripItineraryPreview key={`itinerary-${trip.id}-${planRevision}`} trip={trip} now={now} />}
    <TripPlaceSuggestions trip={trip} onActivityAdded={() => setPlanRevision(value => value + 1)} />
    <TemplateLibrary compact />
  </Stack>;
};
export default OverviewDetails;
