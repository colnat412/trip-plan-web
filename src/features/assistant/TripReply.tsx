import ExpandableReply from './ExpandableReply';
import { Stack, Typography } from '@mui/material';
import { useLocale, useTranslations } from 'next-intl';
import { AppButton, AppLinearProgress, AppErrorState, AppMetricValue } from '@/base/components/ui';
import { formatCurrency, formatDate, formatDateRange } from '@/base/utils';
import CategorySpendingChart from '@/features/expense/components/CategorySpendingChart';
import useTripBudgetSummary from '@/features/expense/hooks/useTripBudgetSummary';
import useTripPlan from '@/features/plan/hooks/useTripPlan';
import ActivityTimelineCard from '@/features/plan/components/ActivityTimelineCard';
import MyBalanceCard from '@/features/settlement/components/MyBalanceCard';
import { useTripSettlementSummary } from '@/features/settlement/hooks/useTripSettlement';
import TripWeatherText from '@/features/trip/components/overview/TripWeatherText';
import type { Trip } from '@/features/trip/types';
import type { Command } from './commands';

export default function TripReply({ trip, command, day, userId, go }: {
  trip: Trip; command: Command; day?: number; userId: string; go: (path: string) => void;
}) {
  const t = useTranslations('assistant');
  const locale = useLocale();
  const expense = useTranslations('expense');
  const tripId = String(trip.id);
  const plan = useTripPlan({ tripId, enabled: command === 'plan' || command === 'trip' });
  const balance = useTripSettlementSummary({ tripId, enabled: command === 'split' || command === 'expense' });
  const budget = useTripBudgetSummary({ tripId, enabled: command === 'budget' || command === 'expense' });
  const waiting = <Typography role="status" color="text.secondary">{t('busy')}</Typography>;
  const query = command === 'budget' ? budget : command === 'split' || command === 'expense' ? balance : plan;
  const path = command === 'split' ? '/settlement' : command === 'expense' || command === 'budget' ? '/expenses' :
    command === 'plan' ? '/plan' : '/overview';
  const open = <AppButton intent="text" size="small" onClick={() => go(path + '?tripId=' + encodeURIComponent(tripId))}>
    {t('open', { name: t(command === 'weather' ? 'trip' : command) })}
  </AppButton>;
  if (command === 'weather') return <Stack><Typography>{trip.destination}</Typography>
    <TripWeatherText trip={trip} loadingFallback={waiting} />{open}</Stack>;
  if (query.error) return <AppErrorState compact status={query.error.status} onRetry={() => void query.refetch()} />;
  if (query.isFetching || query.isStale || query.isLoading) return waiting;
  const metric = (label: string, value: number, currency: string) => <Stack direction="row" useFlexGap
    sx={{ justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
    <Typography variant="body2">{label}</Typography><AppMetricValue>{formatCurrency(value, currency, locale)}</AppMetricValue>
  </Stack>;
  const b = budget.summary;
  const s = balance.summary;
  const p = plan.plan;
  const me = s?.memberBalances.find(item => String(item.userId) === userId);
  const current = day !== undefined ? p?.days.find(item => item.dayNumber === day) : p?.days[0];
  const result = command === 'budget' ? b : command === 'expense' || command === 'split' ? s : p;
  if (!result || String(result.tripId) !== tripId) return <AppErrorState compact onRetry={() => void query.refetch()} />;
  return <Stack spacing={1} useFlexGap sx={{ minWidth: 0 }}>
    <Stack direction="row" useFlexGap sx={{ alignItems: 'baseline', flexWrap: 'wrap', columnGap: 1 }}>
      <Typography sx={{ fontWeight: 700, overflowWrap: 'anywhere' }}>{trip.name}</Typography>
      {command === 'plan' && current && <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
        {t('day', { n: current.dayNumber })} · {formatDate(current.planDate)}
      </Typography>}
      {command === 'trip' && p && <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
        {formatDateRange(p.startDate, p.endDate)}
      </Typography>}
    </Stack>
    {command === 'budget' && b && <>
      {b.totalBudget > 0 ? <>
        <Stack>
          <Typography variant="body2" color="text.secondary">
            {expense(b.remainingBudget < 0 ? 'metrics.overBudget' : 'metrics.remainingBudget')}
          </Typography>
          <AppMetricValue tone={b.remainingBudget < 0 ? 'error' : 'primary'} sx={{ fontSize: 22 }}>
            {formatCurrency(Math.abs(b.remainingBudget), b.currency, locale)}
          </AppMetricValue>
        </Stack>
        <AppLinearProgress value={b.percentageUsed} height={8} aria-label={expense('progress.title')}
          barColor={b.remainingBudget < 0 ? 'error.main' : b.percentageUsed >= 80 ? 'warning.main' : 'primary.main'} />
        <Typography variant="caption" color="text.secondary">
          {expense('metrics.usedRatio', { percent: new Intl.NumberFormat(locale, {
            style: 'percent', maximumFractionDigits: 1,
          }).format(b.percentageUsed / 100) })}
        </Typography>
        {metric(t('budget'), b.totalBudget, b.currency)}
      </> : <Typography>{expense('metrics.noLimit')}</Typography>}
      {metric(t('spent'), b.actualSpent, b.currency)}
    </>}
    {command === 'expense' && s && <>
      <Stack>
        <Typography variant="body2" color="text.secondary">{t('spent')}</Typography>
        <AppMetricValue sx={{ fontSize: 22 }}>{formatCurrency(s.totalExpenses, s.currency, locale)}</AppMetricValue>
      </Stack>
      {me && metric(t('paid'), me.totalPaid, s.currency)}
      {me && metric(t('owed'), me.totalOwed, s.currency)}
      {budget.error ? <AppErrorState compact status={budget.error.status} onRetry={() => void budget.refetch()} />
        : budget.isFetching || budget.isStale ? waiting
        : b && String(b.tripId) === tripId && b.currency === s.currency &&
          <CategorySpendingChart compact hideDetails breakdown={b.categoryBreakdown} currency={b.currency} totalBudget={b.totalBudget} />}
    </>}
    {command === 'split' && s && <ExpandableReply>
      <MyBalanceCard myBalance={s.myBalance} myStatus={s.myStatus} currency={s.currency} />
      {s.suggestedSettlements.filter(item => [String(item.fromUserId), String(item.toUserId)].includes(userId))
        .map(item => <Stack key={item.fromUserId + ':' + item.toUserId}>
          {metric(item.fromUserName + ' → ' + item.toUserName, item.amount, item.currency)}
        </Stack>)}
    </ExpandableReply>}
    {command === 'trip' && p && <Typography>{p.destination}</Typography>}
    {command === 'plan' && (current ? <ExpandableReply>
      {current.activities.map((activity, index) => <ActivityTimelineCard key={activity.id}
        activity={activity} order={index + 1} currency={trip.baseCurrency} readOnly compact />)}
      {!current.activities.length && <Typography>{t('empty')}</Typography>}
    </ExpandableReply> : <Typography>{t('noDay')}</Typography>)}
    {open}
  </Stack>;
}
