'use client';

import { Stack, Typography } from '@mui/material';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { AppPageContainer, AppPageHeader, AppCard, AppButton, AppSelect, AppLoadingState, AppErrorState, AppEmptyState } from '@/base/components/ui';
import AppLink from '@/base/components/ui/AppLink';
import { useAppNavigation } from '@/base/providers/AppNavigationProvider';
import { useTripContext } from '@/features/trip/context/TripContext';
import { useTripPermissions } from '@/features/trip/hooks/useTripPermissions';
import { calculateTripDays } from '@/features/trip/utils/helper';
import type { Trip } from '@/features/trip/types';
import useAiPlannerForm from '../hooks/useAiPlannerForm';
import AiPlannerFields from './AiPlannerFields';
import { DETAIL_CONTENT_WIDTH, FORM_SPACING, PAGE_SPACING } from '@/base/theme/layout';

interface AiPlannerContentProps {
  trip: Trip;
  trips: Trip[];
  selectTrip: (id: string | number | null) => void;
}
const AiPlannerContent = ({ trip, trips, selectTrip }: AiPlannerContentProps) => {
  const t = useTranslations('aiPlanner');
  const router = useRouter();
  const { navigate } = useAppNavigation();
  const { canManage } = useTripPermissions(trip.id);
  const days = calculateTripDays(trip.startDate, trip.endDate);
  const currency = trip.baseCurrency || 'VND';
  const form = useAiPlannerForm({ tripId: trip.id, destination: trip.destination || '', days, currency, enabled: canManage });
  return <Stack sx={{ width: '100%', minWidth: 0, gap: PAGE_SPACING }}>
    <AppPageHeader icon={<AutoAwesomeRoundedIcon />} title={t('title')} badge={trip.name} />
    <AppCard variant="outlined" sx={{ width: '100%', maxWidth: DETAIL_CONTENT_WIDTH, p: { xs: 2, md: 2.5 } }}>
      <Stack component="form" noValidate spacing={FORM_SPACING} aria-busy={form.pending} onSubmit={async event => {
        event.preventDefault();
        if (await form.submit()) {
          const href = `/plan?tripId=${encodeURIComponent(String(trip.id))}`;
          if (navigate) navigate(href); else router.push(href);
        }
      }}>
        <AiPlannerFields form={form} tripId={trip.id} destination={trip.destination || ''} days={days} currency={currency} disabled={!canManage} layout="columns"
          tripSelector={trips.length > 1 ? <AppSelect label={t('selectTripLabel')} value={String(trip.id)} fullWidth size="small"
          options={trips.map(item => ({ value: String(item.id), label: item.name }))} disabled={form.pending}
          onChange={event => selectTrip(String(event.target.value))} /> : undefined} />
        {!canManage && <Typography sx={{ color: 'text.secondary', fontSize: 13 }}>{t('managerRequired')}</Typography>}
        <Stack direction={{ xs: 'column-reverse', sm: 'row' }} spacing={1} sx={{ justifyContent: 'flex-end', borderTop: 1, borderColor: 'divider', pt: 2 }}>
          <AppButton component={AppLink} href={`/plan?tripId=${encodeURIComponent(String(trip.id))}`} intent="secondary" disabled={form.pending}>{t('viewPlanBtn')}</AppButton>
          <AppButton type="submit" intent="primary" disabled={form.pending || !canManage || form.errors.destination || form.errors.days}
            startIcon={form.pending ? undefined : <AutoAwesomeRoundedIcon />}>
            {t(form.pending ? 'pendingCta' : 'generateCta')}
          </AppButton>
        </Stack>
      </Stack>
    </AppCard>
  </Stack>;
};
const AiPlannerView = () => {
  const t = useTranslations('aiPlanner');
  const { trips, activeTrip, selectTrip, openCreateTrip, isLoading, error, refetchTrips } = useTripContext();
  const trip = activeTrip || trips[0];
  return <AppPageContainer>
    {isLoading ? <AppLoadingState /> : error ? <AppErrorState onRetry={() => refetchTrips()} /> : !trip ?
      <AppEmptyState title={t('noTrip')} action={<AppButton intent="primary" onClick={openCreateTrip}>{t('createTripFirst')}</AppButton>} /> :
      <AiPlannerContent key={JSON.stringify([trip.id, trip.destination, trip.startDate, trip.endDate, trip.baseCurrency])} trip={trip} trips={trips} selectTrip={selectTrip} />}
  </AppPageContainer>;
};
export default AiPlannerView;
