'use client';

import { Stack } from '@mui/material';
import {
  AppCard,
  AppSectionHeader,
  AppSectionLink,
  AppErrorState,
} from '@/base/components/ui';
import { useTranslations } from 'next-intl';
import { getZonedDateTime } from '@/base/utils';
import useTripPlan from '@/features/plan/hooks/useTripPlan';
import { getUpcomingActivity } from '@/features/plan/utils/upcoming-activity';
import UpcomingActivitySummary from './UpcomingActivitySummary';
import { getTripTiming } from '../../utils/trip-timing';
import type { Trip } from '../../types';

interface TripItineraryPreviewProps {
  trip: Trip;
  now: Date | null;
}

const TripItineraryPreview = ({ trip, now }: TripItineraryPreviewProps) => {
  const t = useTranslations('overview.nextActivity');
  const timing = now ? getTripTiming(trip, now) : null;
  const finished =
    timing?.phase === 'completed' || timing?.phase === 'cancelled';
  const { plan, isStale, error, refetch } = useTripPlan({
    tripId: trip.id,
    includeActivities: true,
    enabled: Boolean(now) && !finished,
  });
  const days = isStale ? [] : (plan?.days ?? []);
  const clock = now ? getZonedDateTime(now) : null;
  const next = clock ? getUpcomingActivity(days, clock.date, clock.time) : null;
  if (finished || !now || (!next && !error)) return null;

  const planHref = `/plan?tripId=${encodeURIComponent(String(trip.id))}${next ? `&dayId=${encodeURIComponent(next.day.id)}` : ''}`;
  const heading = timing?.phase === 'upcoming' && next
      ? t('first')
      : next?.kind === 'inProgress'
        ? t('inProgress')
        : next?.kind === 'scheduledNow'
          ? t('scheduledNow')
          : t('title');

  return (
    <AppCard
      component="section"
      sx={{
        p: { xs: 2, md: 2.5 },
        pt: { xs: 1, md: 1.5 },
        minWidth: 0,
        width: '100%',
        borderRadius: 'var(--app-radius-card)',
      }}
    >
      <Stack spacing={0.25} sx={{ minWidth: 0 }}>
        <AppSectionHeader
          title={heading}
          actions={
            <AppSectionLink href={planHref}>{t('viewPlan')}</AppSectionLink>
          }
        />
        {error ? (
          <AppErrorState status={error.status} onRetry={() => refetch()} compact />
        ) : next && (
          <UpcomingActivitySummary activity={next.activity} date={next.day.planDate ?? ''} />
        )}
      </Stack>
    </AppCard>
  );
};

export default TripItineraryPreview;
