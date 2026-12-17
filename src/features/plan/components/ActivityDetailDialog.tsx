'use client';

import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AppButton, AppCategoryChip, AppDialog, AppStatusChip } from '@/base/components/ui';
import { formatCurrency } from '@/base/utils';
import type { PlanActivity } from '../types';

interface ActivityDetailDialogProps {
  activity: PlanActivity | null;
  currency: string;
  onClose: () => void;
  onEdit?: (activity: PlanActivity) => void;
}

const pairedFieldsSx = {
  display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 2, minWidth: 0, alignItems: 'start',
} as const;

const ActivityDetailDialog = ({ activity, currency, onClose, onEdit }: ActivityDetailDialogProps) => {
  const t = useTranslations('plan');
  if (!activity) return null;
  const time = [activity.startTime, activity.endTime].filter(Boolean).map(value => value!.slice(0, 5)).join(' – ');
  const field = (label: string, value: string, singleLine = false) => (
    <Stack spacing={0.5} sx={{ minWidth: 0 }}>
      <Typography noWrap={singleLine} sx={{ fontSize: 12, color: 'text.secondary' }}>{label}</Typography>
      <Typography noWrap={singleLine} title={singleLine ? value : undefined}
        sx={{ fontSize: 14, ...(!singleLine && { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }) }}>{value}</Typography>
    </Stack>
  );
  return (
    <AppDialog open onClose={onClose} title={t('activityDetail.title')} maxWidth="sm"
      mobilePresentation="sheet" surface="liquid"
      headerActions={<AppStatusChip label={t(`statuses.${activity.status}`)}
        tone={activity.status === 'COMPLETED' ? 'success' : activity.status === 'IN_PROGRESS' ? 'primary' : 'neutral'}
        sx={{ alignSelf: 'center', flexShrink: 0, '& .MuiChip-label': { whiteSpace: 'nowrap' } }} />}
      actions={onEdit ? <AppButton intent="secondary" onClick={() => onEdit(activity)}>{t('dialog.editTitle')}</AppButton> : undefined}>
      <Stack spacing={2}>
        <Stack spacing={1} sx={{ minWidth: 0 }}>
          <Typography component="h3" sx={{ fontSize: 16, fontWeight: 600, lineHeight: 1.5, overflowWrap: 'anywhere' }}>{activity.title}</Typography>
          <AppCategoryChip category={activity.category} />
        </Stack>
        {activity.imageUrl && <Box component="img" src={activity.imageUrl} alt={activity.title}
          sx={{ width: '100%', maxHeight: 320, objectFit: 'contain', borderRadius: 'var(--app-radius-small)' }} />}
        {(time || activity.location) && <Box sx={pairedFieldsSx}>
          {time && <Box sx={{ minWidth: 0, ...(!activity.location && { gridColumn: '1 / -1' }) }}>{field(t('dialog.timeRangeLabel'), time, true)}</Box>}
          {activity.location && <Box sx={{ minWidth: 0, ...(!time && { gridColumn: '1 / -1' }) }}>{field(t('dialog.locationLabel'), activity.location, true)}</Box>}
        </Box>}
        <Box sx={pairedFieldsSx}>
          {field(t('dialog.estimatedCostLabel'), formatCurrency(activity.estimatedCost, currency))}
          {field(t('activityDetail.actualSpent'), formatCurrency(activity.actualSpent ?? 0, currency))}
        </Box>
        {activity.note && field(t('dialog.noteLabel'), activity.note)}
      </Stack>
    </AppDialog>
  );
};

export default ActivityDetailDialog;
