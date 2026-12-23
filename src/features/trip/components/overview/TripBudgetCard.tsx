'use client';

import { Box, Stack, Typography } from '@mui/material';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import SummarizeOutlinedIcon from '@mui/icons-material/SummarizeOutlined';
import { useLocale, useTranslations } from 'next-intl';
import { AppCard, AppErrorState, AppLoadingState, AppMetricValue } from '@/base/components/ui';
import AppLink from '@/base/components/ui/AppLink';
import { formatCurrency } from '@/base/utils';
import useTripBudgetSummary from '@/features/expense/hooks/useTripBudgetSummary';
import { getTripBudgetMode } from '../../utils/trip-timing';
import type { Trip } from '../../types';

interface TripBudgetCardProps {
  trip: Trip;
  now: Date | null;
  compact?: boolean;
}

const TripBudgetCard = ({ trip, now, compact = false }: TripBudgetCardProps) => {
  const locale = useLocale();
  const t = useTranslations('overview');
  const mode = getTripBudgetMode(trip, now);
  const isRecap = mode === 'recap';
  const { summary, isLoading, isStale, error, refetch } = useTripBudgetSummary({
    tripId: trip.id, enabled: mode != null && !isRecap,
  });
  const hasBudget = summary != null && summary.totalBudget > 0;
  const isOver = hasBudget && summary.remainingBudget < 0;
  const currency = summary?.currency || trip.baseCurrency;
  const amount = mode === 'budget' ? hasBudget ? summary?.totalBudget : null
    : hasBudget ? Math.abs(summary.remainingBudget) : summary?.actualSpent;
  const amountLabel = mode === 'budget' ? t('budgetDisplay.budget')
    : hasBudget ? t(isOver ? 'overBudget' : 'remaining') : t('budgetDisplay.spent');
  const ready = isRecap || (summary != null && !isLoading && !isStale && !error && mode != null);
  const missingSummary = !isLoading && !isStale && summary == null;
  const paddingStart = compact ? { xs: 0.25, lg: 1.5 } : 1.5;
  const title = <Typography component="h2" sx={{ fontSize: 14, fontWeight: 600, lineHeight: 1.4, overflowWrap: 'anywhere' }}>
    {isRecap ? t('budgetDisplay.recap') : t('tripBudget')}
  </Typography>;

  return <AppCard component="section" interactive={ready} sx={{
    width: '100%', minWidth: 0, p: isRecap ? { xs: 0, sm: 0 } : 0, borderRadius: 'var(--app-radius-control)',
  }}>
    {ready ? <Box component={AppLink} href={`/expenses?tripId=${encodeURIComponent(String(trip.id))}`}
      title={t('manageBudget')} sx={{
        display: 'flex', alignItems: 'center', gap: 1, minHeight: isRecap ? 46 : 52,
        ...(isRecap ? { px: 1.5, py: 1 } : {
          paddingInlineStart: paddingStart, paddingInlineEnd: compact ? 1.25 : 1.5, py: 0.5,
        }),
        minWidth: 0, color: 'text.primary', textAlign: 'start',
        borderRadius: 'inherit',
        '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
      }}>
      {isRecap ? <SummarizeOutlinedIcon sx={{ fontSize: 24, color: 'primary.main', flexShrink: 0 }} />
        : <AccountBalanceWalletOutlinedIcon sx={{ fontSize: 24, color: 'primary.main', flexShrink: 0 }} />}
      <Stack spacing={0.25} sx={{ flex: 1, minWidth: 0 }}>
        {title}
        {isRecap ? <Typography sx={{ fontSize: 12, color: 'text.secondary', overflowWrap: 'anywhere' }}>
          {t('budgetDisplay.recapDescription')}
        </Typography> : <Box sx={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: 0.75 }}>
          <Typography sx={{ fontSize: 12, color: 'text.secondary', overflowWrap: 'anywhere' }}>
            {amountLabel}
          </Typography>
          <AppMetricValue tone={mode !== 'budget' && isOver ? 'error' : mode === 'remaining' && hasBudget ? 'success' : 'primary'}
            sx={{ fontSize: amount == null ? 12 : 15, minWidth: 0, overflowWrap: 'anywhere', textAlign: 'left' }}>
            {amount == null ? t('budgetDisplay.noBudget') : formatCurrency(amount, currency, locale)}
          </AppMetricValue>
        </Box>}
      </Stack>
      <ChevronRightRoundedIcon aria-hidden="true" sx={{ fontSize: 18, color: 'text.secondary', flexShrink: 0 }} />
    </Box> : <Stack spacing={0.75} sx={{
      paddingInlineStart: paddingStart, paddingInlineEnd: compact ? 1.25 : 1.5, py: 0.5, minHeight: 52,
    }}>
      {title}
      {error || missingSummary ? <AppErrorState status={error?.status} onRetry={() => refetch()} compact />
        : <AppLoadingState local />}
    </Stack>}
  </AppCard>;
};

export default TripBudgetCard;
