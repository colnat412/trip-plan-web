'use client';

import { Box, Typography, Stack } from '@mui/material';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import { useLocale, useTranslations } from 'next-intl';
import { AppButton, AppErrorState, AppLinearProgress, AppMetricValue } from '@/base/components/ui';
import { formatCurrency, getBudgetBalanceTone } from '@/base/utils';
import MobileBudgetSummaryCard, { type MobileBudgetSummaryCardProps } from './MobileBudgetSummaryCard';

export type BudgetMetricsCardsProps = MobileBudgetSummaryCardProps;

const BudgetMetricsCards = (props: BudgetMetricsCardsProps) => {
  const { summary, currency = 'VND', onOpenSetBudget, hasError, errorStatus, onRetry } = props;
  const locale = useLocale();
  const t = useTranslations('expense.metrics');
  const totalBudget = summary?.totalBudget ?? 0;
  const actualSpent = summary?.actualSpent ?? 0;
  const remainingBudget = summary?.remainingBudget ?? 0;
  const percentageUsed = summary?.percentageUsed ?? 0;
  const curr = summary?.currency || currency;
  const remainingTone = getBudgetBalanceTone(totalBudget, remainingBudget);
  const isOverBudget = totalBudget > 0 && remainingBudget < 0;
  const overLimitCategoriesCount = (summary?.categoryBreakdown || []).filter(
    item => item.limitAmount > 0 && item.spentAmount > item.limitAmount,
  ).length;
  const metrics = [
    {
      id: 'budget', label: t('totalBudget'), amount: totalBudget,
      tone: 'primary' as const, icon: <AccountBalanceWalletRoundedIcon fontSize="small" />,
      helper: t('entireTripLimit'),
    },
    {
      id: 'spent', label: t('actualSpent'), amount: actualSpent,
      tone: isOverBudget ? 'error' as const : 'primary' as const,
      icon: <ShoppingCartRoundedIcon fontSize="small" />,
      helper: totalBudget > 0 ? t('percentOfBudget', { percent: percentageUsed.toFixed(1) }) : t('noLimit'),
    },
    {
      id: 'remaining', label: t(isOverBudget ? 'overBudget' : 'remainingBudget'),
      amount: totalBudget > 0 ? Math.abs(remainingBudget) : null,
      tone: remainingTone, icon: <SavingsRoundedIcon fontSize="small" />,
      helper: totalBudget <= 0 ? t('noLimit') : isOverBudget ? t('warningNeedCompensation')
        : remainingTone === 'warning' || remainingTone === 'error' ? t('lowBudget') : t('underControl'),
    },
  ];

  if (hasError) return <AppErrorState status={errorStatus} onRetry={onRetry} compact />;

  return <>
    <MobileBudgetSummaryCard {...props} />
    <Stack sx={{ display: { xs: 'none', sm: 'flex' }, minWidth: 0, flex: 1, justifyContent: 'center', gap: 2.5, py: 1 }}>
      <Box sx={{ display: 'flex', gap: 2, minWidth: 0 }}>
        {metrics.map(metric => <Stack key={metric.id} component="section" aria-label={metric.label}
          sx={{ flex: '1 1 0', minWidth: 0, gap: 0.75 }}>
          <Stack direction="row" sx={{ alignItems: 'center', minWidth: 0, gap: 0.75 }}>
            <Box sx={{ display: 'flex', color: `${metric.tone}.main`, flexShrink: 0 }}>{metric.icon}</Box>
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: 'text.secondary', overflowWrap: 'anywhere' }}>
              {metric.label}
            </Typography>
          </Stack>
          <AppMetricValue tone={metric.tone} sx={{ fontSize: { sm: 20, xl: 22 }, overflowWrap: 'anywhere' }}>
            {metric.amount == null ? '—' : formatCurrency(metric.amount, curr, locale)}
          </AppMetricValue>
          <Typography sx={{ fontSize: 12, color: metric.id === 'remaining' ? `${metric.tone}.main` : 'text.secondary', overflowWrap: 'anywhere' }}>
            {metric.helper}
          </Typography>
          {metric.id === 'budget' && totalBudget === 0 && onOpenSetBudget && (
            <AppButton size="small" intent="secondary" onClick={onOpenSetBudget} sx={{ alignSelf: 'flex-start' }}>
              {t('setupBudget')}
            </AppButton>
          )}
        </Stack>)}
      </Box>
      {totalBudget > 0 && <AppLinearProgress aria-label={t('spendingRatioLabel')} value={percentageUsed}
        height={6} barColor={isOverBudget ? 'error.main' : remainingTone === 'warning' ? 'warning.main' : 'primary.main'} />}
      {overLimitCategoriesCount > 0 && <Stack direction="row" sx={{ alignItems: 'center', gap: 0.75, color: 'error.main' }}>
        <WarningAmberRoundedIcon sx={{ fontSize: 16, flexShrink: 0 }} />
        <Typography sx={{ fontSize: 12, fontWeight: 600, overflowWrap: 'anywhere' }}>
          {t('categoriesOverLimit', { count: overLimitCategoriesCount })}
        </Typography>
      </Stack>}
    </Stack>
  </>;
};

export default BudgetMetricsCards;
