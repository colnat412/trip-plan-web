'use client';

import type { ReactNode } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import { useTranslations } from 'next-intl';

import { AppAvatarStack } from '@/base/components/ui';
import AppLink from '@/base/components/ui/AppLink';
import { formatDateRange } from '@/base/utils';
import { useTripContext } from '../../context/TripContext';
import { useActiveTripMembers } from '../../hooks/useTripMembers';
import type { Trip } from '../../types';
import TripWeatherText from './TripWeatherText';
import TripCover from './TripCover';
import TripTicketDivider from './TripTicketDivider';

interface ActiveTripBannerProps {
  trip: Trip;
  compact?: boolean;
  notice?: ReactNode;
}

const ActiveTripBanner = ({
  trip,
  compact = false,
  notice,
}: ActiveTripBannerProps) => {
  const tMembers = useTranslations('members');
  const tWorkspace = useTranslations('tripWorkspace');
  const { openMembers, isMembersOpen } = useTripContext();
  const { activeMembers, isLoading, isStale, error } = useActiveTripMembers({
    tripId: trip.id,
    enabled: !isMembersOpen,
  });

  return (
    <Box
      component="section"
      aria-label={trip.name}
      sx={{
        width: '100%',
        borderRadius: 'var(--app-radius-panel)',
        overflow: 'hidden',
        flexShrink: 0,
        position: 'relative',
      }}
    >
      <Box
        component={AppLink}
        href={`/plan?tripId=${encodeURIComponent(String(trip.id))}`}
        aria-label={`${tWorkspace('plan')}: ${trip.name}`}
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          borderRadius: 'inherit',
          '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -3 },
        }}
      />
      <TripCover trip={trip} size={compact ? 'compact' : 'full'} notice={notice} actions={
        <Box sx={{ position: 'relative', zIndex: 2 }}>
          <AppAvatarStack
            items={!isStale && !error ? activeMembers : []}
            loading={isLoading || (isStale && !error)}
            label={error || isStale ? tMembers('dialogTitle') : tMembers('viewMembers', { count: activeMembers.length })}
            onClick={() => openMembers(false)}
          />
        </Box>
      } />
      <TripTicketDivider />
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        useFlexGap
        sx={{
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          px: compact ? { xs: 2, sm: 2.5 } : { xs: 2.5, sm: 3 },
          pb: compact ? { xs: 2, sm: 2.5 } : { xs: 2.5, sm: 3 },
          pt: compact ? 1.5 : 2,
          bgcolor: 'background.paper', color: 'text.primary',
          rowGap: '8px',
          columnGap: '16px',
          minWidth: 0,
        }}
      >
        {trip.destination && (
          <Stack
            direction="row"
            useFlexGap
            sx={{ alignItems: 'center', gap: '6px', minWidth: 0, maxWidth: '100%' }}
          >
            <LocationOnRoundedIcon
              sx={{ fontSize: '16px', flexShrink: 0 }}
            />
            <Typography
              noWrap
              title={trip.destination}
              sx={{
                fontSize: '14px',
                minWidth: 0,
                color: 'inherit',
                lineHeight: 1.5,
              }}
            >
              {trip.destination}
            </Typography>
          </Stack>
        )}
        <Stack
          direction="row"
          useFlexGap
          sx={{
            alignItems: 'center',
            gap: '12px',
            minWidth: 0,
            maxWidth: '100%',
          }}
        >
          <Stack
            direction="row"
            useFlexGap
            sx={{ alignItems: 'center', gap: '6px', minWidth: 0 }}
          >
            <CalendarTodayOutlinedIcon
              sx={{ fontSize: '16px', flexShrink: 0 }}
            />
            <Typography
              sx={{ fontSize: '14px', color: 'inherit', lineHeight: 1.5 }}
            >
              {formatDateRange(trip.startDate, trip.endDate, 'DD/MM/YYYY')}
            </Typography>
          </Stack>
          <TripWeatherText
            key={`${trip.id}:${trip.startDate}:${trip.endDate}:${trip.destination}`}
            trip={trip}
          />
        </Stack>
      </Stack>
      {!compact && Boolean(trip.description?.trim()) && (
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'stretch', sm: 'center' },
            gap: 2,
            p: { xs: 2.5, sm: 3 },
            bgcolor: 'background.paper',
            borderTop: 1,
            borderColor: 'divider',
          }}
        >
          <Typography
            sx={{
              flex: 1,
              minWidth: 0,
              fontSize: '14px',
              color: 'text.secondary',
              lineHeight: 1.7,
              overflowWrap: 'anywhere',
              whiteSpace: 'pre-line',
            }}
          >
            {trip.description}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default ActiveTripBanner;
