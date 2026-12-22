'use client';

import AppErrorState from '@/base/components/ui/AppErrorState';
import AppLoadingState from '@/base/components/ui/AppLoadingState';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import NorthEastRoundedIcon from '@mui/icons-material/NorthEastRounded';

import { useState } from 'react';
import { Box, SvgIcon, Stack, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import {
  AppButton,
  AppCard,
  AppEmptyState,
  AppFloatingActionButton,
  AppMetricValue,
  AppPageContainer,
  AppPageHeader,
  AppToast,
  type AppToastSeverity,
  type ColumnFilterValue,
  type TableSortState,
} from '@/base/components/ui';
import { formatCurrency } from '@/base/utils';
import { useTripContext } from '@/features/trip/context/TripContext';
import { useTripPermissions } from '@/features/trip/hooks/useTripPermissions';
import useTripBudgetSummary from '../hooks/useTripBudgetSummary';
import useTripExpenses from '../hooks/useTripExpenses';
import {
  useCreateExpense,
  useUpdateExpense,
  useDeleteExpense,
  useSetBudget,
} from '../hooks/useExpenseMutation';
import CategorySpendingList from './CategorySpendingList';
import CategorySpendingChart from './CategorySpendingChart';
import ExpenseTable from './ExpenseTable';
import AddExpenseDialog from './AddExpenseDialog';
import EditExpenseDialog from './EditExpenseDialog';
import DeleteExpenseDialog from './DeleteExpenseDialog';
import SetBudgetDialog from './SetBudgetDialog';
import ExpenseDetailDialog from './ExpenseDetailDialog';
import type {
  CreateExpensePayload,
  Expense,
  SetBudgetPayload,
  UpdateExpensePayload,
} from '../types';

// Tạm ẩn phần chi tiết ngân sách theo nhóm; bật lại khi cần.
const SHOW_CATEGORY_BUDGET_DETAILS = false;
const SHOW_EXPENSE_FILTERS = false;

const ExpenseOverview = () => {
  const router = useRouter();
  const t = useTranslations('expense');
  const locale = useLocale();
  const tErrors = useTranslations('errors');
  const {
    activeTrip,
    error: tripError,
    refetchTrips,
    isLoading: isTripLoading,
  } = useTripContext();
  const tripId = activeTrip?.id;

  const { canWrite, canManage, canManageRecord } = useTripPermissions(tripId);

  const [page, setPage] = useState(0);
  const [sort, setSort] = useState<TableSortState | null>(null);
  const [filters, setFilters] = useState<Record<string, ColumnFilterValue>>({});

  const [addOpen, setAddOpen] = useState(false);
  const [detailExpense, setDetailExpense] = useState<Expense | null>(null);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deletingExpense, setDeletingExpense] = useState<Expense | null>(null);
  const [setBudgetOpen, setSetBudgetOpen] = useState(false);
  const [loadedTripId, setLoadedTripId] = useState<string | null>(null);

  const activeFilters = SHOW_EXPENSE_FILTERS ? filters : {};
  const search = typeof activeFilters.title === 'string' ? activeFilters.title : undefined;
  const category =
    typeof activeFilters.category === 'string'
      ? activeFilters.category
      : Array.isArray(activeFilters.category)
        ? activeFilters.category.join(',')
        : undefined;
  const payer = typeof activeFilters.payer === 'string' ? activeFilters.payer : undefined;
  const splitType =
    typeof activeFilters.splitType === 'string'
      ? activeFilters.splitType
      : Array.isArray(activeFilters.splitType)
        ? activeFilters.splitType.join(',')
        : undefined;

  const handleSortChange = (newSort: TableSortState | null) => {
    setSort(newSort);
    setPage(0);
  };

  const handleFilterChange = (
    newFilters: Record<string, ColumnFilterValue>,
  ) => {
    setFilters(newFilters);
    setPage(0);
  };

  const [toast, setToast] = useState<{
    open: boolean;
    message: string;
    severity: AppToastSeverity;
  }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const showToast = (
    message: string,
    severity: AppToastSeverity = 'success',
  ) => {
    setToast({ open: true, message, severity });
  };

  const {
    summary: rawSummary,
    isStale: isSummaryStale,
    error: summaryError,
    isLoading: isSummaryLoading,
    refetch: refetchSummary,
  } = useTripBudgetSummary({ tripId });
  const summary = isSummaryStale ? null : rawSummary;

  const {
    expenses,
    error: expensesError,
    pagination,
    isLoading: isExpensesLoading,
    isFetching: isExpensesFetching,
    isStale: isExpensesStale,
    refetch: refetchExpenses,
  } = useTripExpenses({
    tripId,
    page,
    size: 10,
    search,
    title: search,
    category,
    payer,
    splitType,
    sortBy: sort?.columnId,
    sortDirection: sort?.direction,
  });

  const refreshAll = () => {
    refetchSummary();
    refetchExpenses();
  };

  const { createExpenseAsync, isPending: isCreating } = useCreateExpense({
    tripId: tripId ?? '',
    options: {
      onSuccess: () => {
        showToast(t('toasts.createSuccess'));
        setAddOpen(false);
        refreshAll();
      },
      onError: () => {
        showToast(t('toasts.createError'), 'error');
      },
    },
  });

  const { updateExpenseAsync, isPending: isUpdating } = useUpdateExpense({
    tripId: tripId ?? '',
    expenseId: editingExpense?.id ?? '',
    options: {
      onSuccess: () => {
        showToast(t('toasts.updateSuccess'));
        setEditingExpense(null);
        refreshAll();
      },
      onError: () => {
        showToast(t('toasts.updateError'), 'error');
      },
    },
  });

  const { deleteExpenseAsync, isPending: isDeleting } = useDeleteExpense({
    tripId: tripId ?? '',
    expenseId: deletingExpense?.id ?? '',
    options: {
      onSuccess: () => {
        showToast(t('toasts.deleteSuccess'));
        setEditingExpense(current => current && String(current.id) === String(deletingExpense?.id) ? null : current);
        setDetailExpense(current => current && String(current.id) === String(deletingExpense?.id) ? null : current);
        setDeletingExpense(null);
        refreshAll();
      },
      onError: () => {
        showToast(t('toasts.deleteError'), 'error');
      },
    },
  });

  const { setBudgetAsync, isPending: isSettingBudget } = useSetBudget({
    tripId: tripId ?? '',
    options: {
      onSuccess: () => {
        showToast(t('toasts.setBudgetSuccess'));
        setSetBudgetOpen(false);
        refreshAll();
      },
      onError: () => {
        showToast(t('toasts.setBudgetError'), 'error');
      },
    },
  });

  const handleCreateSubmit = async (payload: CreateExpensePayload) => {
    if (!tripId) return;
    await createExpenseAsync(payload);
  };

  const handleUpdateSubmit = async (payload: UpdateExpensePayload) => {
    if (!tripId || !editingExpense) return;
    await updateExpenseAsync(payload);
  };

  const handleDeleteConfirm = async () => {
    if (!tripId || !deletingExpense) return;
    await deleteExpenseAsync({});
  };

  const handleSetBudgetSubmit = async (payload: SetBudgetPayload) => {
    if (!tripId) return;
    await setBudgetAsync(payload);
  };

  // The first render precedes the query effects, so isLoading alone misses it.
  // Remember readiness for this trip so pagination/refetch stays local afterwards.
  const tripKey = tripId == null ? null : String(tripId);
  const currentDataReady = Boolean(summary) && !isExpensesStale;
  if (tripKey && currentDataReady && loadedTripId !== tripKey) {
    setLoadedTripId(tripKey);
  }
  const initialLoading = Boolean(activeTrip) && loadedTripId !== tripKey && !currentDataReady;

  if (tripError || summaryError || expensesError) {
    return (
      <AppPageContainer embedded>
        <AppErrorState
          title={!tripError && summaryError?.message.includes('TRIP_FINANCIAL_CURRENCY_CONFLICT') ? tErrors('financialCurrencyConflict') : undefined}
          status={(tripError ?? summaryError ?? expensesError)?.status}
          onRetry={() =>
            tripError
              ? refetchTrips()
              : Promise.allSettled([refetchSummary(), refetchExpenses()])
          }
        />
      </AppPageContainer>
    );
  }
  if ((isTripLoading && !activeTrip) || initialLoading) {
    return (
      <AppPageContainer embedded>
        <AppLoadingState />
      </AppPageContainer>
    );
  }

  if (!activeTrip) {
    return (
      <AppPageContainer embedded>
        <AppEmptyState title={t('noTripTitle')} action={
          <AppButton intent="primary" onClick={() => router.push('/trips')}>{t('viewTrips')}</AppButton>
        } />
      </AppPageContainer>
    );
  }

  const currency = (summary?.currency || activeTrip.baseCurrency).trim().toUpperCase() || 'VND';
  const budgetMetrics = summary ? [
    { id: 'budget', label: t('spendingChart.budget'),
      amount: summary.totalBudget > 0 ? summary.totalBudget : null },
    { id: 'spent', label: t('metrics.actualSpent'), amount: summary.actualSpent },
  ] : [];

  return (
    <AppPageContainer
      embedded
      floatingAction={canWrite ? (
        <AppFloatingActionButton
          label={t('addExpense')}
          onClick={() => setAddOpen(true)}
        />
      ) : undefined}
    >
      <AppPageHeader title={t('pageTitle')} titleActions={
        <Typography component="span" sx={{ color: 'text.secondary', fontSize: 12, fontWeight: 600 }}>
          {currency}
        </Typography>
      } />

      <AppCard component="section"
        sx={{ width: '100%', minWidth: 0, flexShrink: 0, p: 2 }}
        contentSx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}
      >
        {summary && (
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 1,
            width: '100%', maxWidth: { sm: 440 }, alignSelf: 'center' }}>
            {budgetMetrics.map(({ id, label, amount }) => {
              const isBudget = id === 'budget';
              const editable = isBudget && canManage;
              const fullValue = amount == null ? t('metrics.noLimit') : formatCurrency(amount, currency, locale);
              const amountText = amount == null ? fullValue : formatCurrency(amount, currency, locale, false);
              const MetricIcon = isBudget ? AttachMoneyRoundedIcon : NorthEastRoundedIcon;
              const content = (
                <Stack component="span" sx={{ width: '100%', minWidth: 0, gap: 1,
                  paddingInlineStart: 0.25, paddingInlineEnd: 1, py: 0,
                  alignItems: 'flex-start', justifyContent: 'center', textAlign: 'start' }}>
                  <Stack component="span" direction="row" useFlexGap spacing={0.5}
                    sx={{ alignItems: 'center', width: '100%', minHeight: 14, minWidth: 0 }}>
                    <MetricIcon aria-hidden="true" sx={{ fontSize: 16, flexShrink: 0, color: isBudget ? 'primary.main' : 'text.secondary' }} />
                    <Typography component="span" noWrap title={label}
                      sx={{ color: 'text.secondary', fontSize: 11, fontWeight: 500, lineHeight: '14px', minWidth: 0 }}>
                      {label}
                    </Typography>
                    {editable && <SvgIcon aria-hidden="true" sx={{ fontSize: 14, color: 'primary.main', flexShrink: 0 }}>
                      <path d="M13 21h8M4 16l-1 5 5-1L20 8a2.8 2.8 0 0 0-4-4L4 16Zm10-10 4 4"
                        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </SvgIcon>}
                  </Stack>
                  <AppMetricValue sx={{ color: isBudget ? 'primary.main' : 'text.primary',
                    fontSize: 14, fontWeight: 700, lineHeight: '18px' }}>{amountText}</AppMetricValue>
                </Stack>
              );
              return (
                <AppCard key={id} variant="outlined" data-finance-custom-surface
                  sx={theme => {
                    const palette = theme.vars?.palette ?? theme.palette;
                    return { minWidth: 0, minHeight: 46, display: 'flex', p: 0, ...(isBudget && {
                      borderColor: `color-mix(in srgb, ${palette.primary.main} 34%, ${palette.divider})`,
                    }) };
                  }}
                  contentSx={{ display: 'flex', alignItems: 'stretch', borderRadius: 'inherit' }}>
                  {editable ? (
                    <AppButton data-liquid-skip intent="text" size="small" fullWidth wrapLabel disableRipple
                      aria-label={`${label}: ${fullValue}. ${t('setBudget')}`}
                      title={t('setBudget')} onClick={() => setSetBudgetOpen(true)}
                      disabled={isSummaryLoading || isSummaryStale || isSettingBudget}
                      sx={{ minWidth: 0, p: 0, paddingInline: 0, border: 0, borderRadius: 'inherit',
                        '&.Mui-focusVisible': { outlineOffset: -2 },
                        '&:hover': { backgroundColor: 'transparent' },
                        '&:active': {
                          backdropFilter: 'blur(8px)',
                          '@media (prefers-reduced-transparency: reduce), (forced-colors: active)': { backdropFilter: 'none' },
                        },
                      }}>
                      {content}
                    </AppButton>
                  ) : content}
                </AppCard>
              );
            })}
          </Box>
        )}
        {summary?.categoryBreakdown && (
          <Stack spacing={1.5} sx={{ minWidth: 0, flex: { xl: '1 1 0' },
            py: { xl: 1 }, justifyContent: 'center' }}>
            <CategorySpendingChart
              compact
              key={String(tripId)}
              breakdown={summary.categoryBreakdown}
              currency={currency}
              totalBudget={summary.totalBudget}
            />
            {SHOW_CATEGORY_BUDGET_DETAILS && summary.categoryBreakdown.some(
              (item) => item.spentAmount > 0 || item.limitAmount > 0,
            ) && (
              <Box component="details">
                <Box
                  component="summary"
                  sx={{
                    cursor: 'pointer',
                    color: 'primary.main',
                    py: 1.5,
                    fontSize: '14px',
                    fontWeight: 600,
                  }}
                >
                  {t('spendingChart.budgetDetails')}
                </Box>
                <CategorySpendingList
                  breakdown={summary.categoryBreakdown}
                  currency={currency}
                  showCurrency={false}
                  onOpenSetBudget={
                    canManage ? () => setSetBudgetOpen(true) : undefined
                  }
                />
              </Box>
            )}
          </Stack>
        )}
      </AppCard>

      <AppCard component="section" sx={{ width: '100%', minWidth: 0, flexShrink: 0, p: { xs: 1, sm: 2 } }}>
        <ExpenseTable
          expenses={expenses}
          pageCurrency={currency}
          dailyTotals={summary?.dailyTotals}
          isLoading={isExpensesLoading || isExpensesStale}
          isFetching={isExpensesFetching}
          pagination={pagination}
          onPageChange={(newPage) => setPage(newPage)}
          onViewDetail={(expense) => setDetailExpense(expense)}
          sort={sort}
          onSortChange={handleSortChange}
          filters={activeFilters}
          onFilterChange={SHOW_EXPENSE_FILTERS ? handleFilterChange : undefined}
          readOnly={!canWrite}
        />
      </AppCard>

      <ExpenseDetailDialog
        open={Boolean(detailExpense)}
        expense={detailExpense}
        onClose={() => setDetailExpense(null)}
        onEdit={(expense) => setEditingExpense(expense)}
        readOnly={!canManageRecord(detailExpense?.createdBy)}
        onDelete={canManageRecord(detailExpense?.createdBy) ? (expense) => setDeletingExpense(expense) : undefined}
        isDeleting={isDeleting}
      />

      <AddExpenseDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSubmit={handleCreateSubmit}
        isLoading={isCreating}
        tripCurrency={activeTrip.baseCurrency}
        tripId={tripId}
      />

      <EditExpenseDialog
        open={Boolean(editingExpense)}
        expense={editingExpense}
        onClose={() => setEditingExpense(null)}
        onSubmit={handleUpdateSubmit}
        isLoading={isUpdating || isDeleting}
      />

      <DeleteExpenseDialog
        open={Boolean(deletingExpense)}
        expense={deletingExpense}
        onClose={() => setDeletingExpense(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
      />

      <SetBudgetDialog
        open={setBudgetOpen}
        summary={summary}
        tripCurrency={activeTrip.baseCurrency}
        onClose={() => setSetBudgetOpen(false)}
        onSubmit={handleSetBudgetSubmit}
        isLoading={isSettingBudget}
      />

      <AppToast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </AppPageContainer>
  );
};

export default ExpenseOverview;
