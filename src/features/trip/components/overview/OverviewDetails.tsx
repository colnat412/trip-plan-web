'use client';

import { useState } from 'react';
import { Box, Stack } from '@mui/material';
import { PAGE_SPACING } from '@/base/theme/layout';
import type { Trip } from '../../types';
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
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: { xs: 1.5, lg: PAGE_SPACING.md }, minWidth: 0 }}>
      <Box sx={{ flex: { lg: '3 1 0' }, minWidth: 0 }}>
        <ActiveTripBanner trip={trip} compact notice={<TripCountdown trip={trip} now={now} />} />
      </Box>
      <Stack useFlexGap sx={{ flex: { lg: '2 1 0' }, minWidth: 0, gap: PAGE_SPACING }}>
        <TripWorkspaceLinks tripId={trip.id} />
        <TripBudgetCard key={`budget-${trip.id}`} trip={trip} now={now} compact />
      </Stack>
    </Box>
    {showUpcoming && <TripItineraryPreview key={`itinerary-${trip.id}-${planRevision}`} trip={trip} now={now} />}
    <TripPlaceSuggestions trip={trip} onActivityAdded={() => setPlanRevision(value => value + 1)} />
    <TemplateLibrary compact />
  </Stack>;
};
export default OverviewDetails;
