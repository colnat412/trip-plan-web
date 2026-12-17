'use client';

import AppErrorState from '@/base/components/ui/AppErrorState';
import AppLoadingState from '@/base/components/ui/AppLoadingState';

import { useState } from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import {
  AppButton,
  AppCard,
  AppEmptyState,
  AppFloatingActionButton,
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

  const budgetLabel = !summary ? '—' : summary.totalBudget > 0
    ? formatCurrency(summary.totalBudget, summary.currency || activeTrip.baseCurrency, locale)
    : t('metrics.noLimit');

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
      <AppPageHeader
        title={t('pageTitle')}
        titleActions={canManage ? (
          <AppButton
            intent="text"
            aria-label={t('setBudget')}
            title={t('setBudget')}
            onClick={() => setSetBudgetOpen(true)}
            disabled={!summary || isSummaryLoading || isSummaryStale || isSettingBudget}
            sx={{ minHeight: 44, minWidth: 0, maxWidth: '60vw', fontSize: { xs: 14, sm: 18 }, fontWeight: 700, overflowWrap: 'anywhere' }}
          >
            {t('budgetTotal', { amount: budgetLabel })}
          </AppButton>
        ) : (
          <Typography title={t('metrics.totalBudget')} sx={{ color: 'primary.main', fontSize: { xs: 14, sm: 18 }, fontWeight: 700, maxWidth: '60vw', overflowWrap: 'anywhere' }}>
            {t('budgetTotal', { amount: budgetLabel })}
          </Typography>
        )}
      />

      <AppCard component="section"
        sx={{ width: '100%', minWidth: 0, flexShrink: 0, p: 2 }}
        contentSx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
      >
        {summary?.categoryBreakdown && (
          <Stack spacing={1.5} sx={{ minWidth: 0, flex: { xl: '1 1 0' },
            py: { xl: 1 }, justifyContent: 'center' }}>
            <CategorySpendingChart
              compact
              key={String(tripId)}
              breakdown={summary.categoryBreakdown}
              currency={summary.currency || activeTrip.baseCurrency}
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
                  currency={summary.currency || activeTrip.baseCurrency}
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
