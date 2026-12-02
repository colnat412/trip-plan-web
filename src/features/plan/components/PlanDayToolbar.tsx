'use client';

import { Box, Typography } from '@mui/material';
import { useLocale, useTranslations } from 'next-intl';
import { AppMetricValue } from '@/base/components/ui';
import { formatCurrency, formatDate } from '@/base/utils';
import type { PlanDay } from '../types';

interface PlanDayToolbarProps {
  day: PlanDay;
  currency: string;
  onResetDay?: () => void;
  onOptimizeRoute?: () => void;
  isLoadingRoute?: boolean;
}

const PlanDayToolbar = ({ day, currency }: PlanDayToolbarProps) => {
  const t = useTranslations('plan');
  const locale = useLocale();
  return (
    <Box component="section" sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 0.75, minWidth: 0, fontSize: 12 }}>
      <Typography component="h2" sx={{ fontSize: 13, fontWeight: 600 }}>
        {day.planDate ? formatDate(day.planDate) : t('dayTab', { day: day.dayNumber })}
      </Typography>
      <Box component="span" aria-hidden="true" sx={{ color: 'text.disabled' }}>·</Box>
      <Typography component="span" sx={{ fontSize: 'inherit', color: 'text.secondary' }}>{t('activityCount', { count: day.totalActivities })}</Typography>
      {day.totalEstimatedCost > 0 && <>
        <Box component="span" aria-hidden="true" sx={{ color: 'text.disabled' }}>·</Box>
        <Box component="span" sx={{ display: 'inline-flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 0.5, minWidth: 0 }}>
          <Box component="span" sx={{ color: 'text.secondary' }}>{t('estimatedShort')}:</Box>
          <AppMetricValue component="span" title={`${t('dayTotalCostLabel')}: ${formatCurrency(day.totalEstimatedCost, currency, locale)}`}>
            {formatCurrency(day.totalEstimatedCost, currency, locale)}
          </AppMetricValue>
        </Box>
      </>}
    </Box>
  );
};
export default PlanDayToolbar;
