'use client';
import { Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AppButton, AppCard, AppSectionHeader } from '@/base/components/ui';
import AppLink from '@/base/components/ui/AppLink';
import { usePreparation } from '../hooks/usePreparation';
import type { Trip } from '@/features/trip/types';
interface PreparationCardProps { trip: Trip }
const PreparationCard = ({ trip }: PreparationCardProps) => {
  const t = useTranslations('preparation');
  const query = usePreparation(trip.id, trip.status === 'DRAFT' || trip.status === 'IN_PROGRESS');
  const summary = query.summary;
  if (!summary?.active || (summary.checklistTotal > 0 && summary.checklistRemaining === 0 && summary.emptyDays.length === 0)) return null;
  const href = `/plan?tripId=${encodeURIComponent(String(trip.id))}`;
  return <AppCard variant="outlined" sx={{ p: 2, bgcolor: 'background.paper' }}>
    <Stack spacing={1.5}>
      <AppSectionHeader title={t('title')} />
      {(summary.checklistTotal === 0 || summary.checklistRemaining > 0) && <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <Typography sx={{ fontSize: 13 }}>{summary.checklistTotal === 0 ? t('noChecklist') : t('remaining', { count: summary.checklistRemaining })}</Typography>
        <AppButton component={AppLink} href={`${href}&checklist=1`} intent="text" size="small">{t('prepare')}</AppButton>
      </Stack>}
      {summary.emptyDays.length > 0 && <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <Typography sx={{ fontSize: 13 }}>{t('emptyDays', { count: summary.emptyDays.length })}</Typography>
        <AppButton component={AppLink} href={summary.emptyDays[0].id ? `${href}&dayId=${encodeURIComponent(summary.emptyDays[0].id)}` : href} intent="text" size="small">{t('planDays')}</AppButton>
      </Stack>}
    </Stack>
  </AppCard>;
};
export default PreparationCard;
