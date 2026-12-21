'use client';

import { financeFormSx } from '@/base/theme/finance-form';
import useDialogDraft from '@/base/hooks/use-dialog-draft';

import React, { useMemo, useState } from 'react';
import { Box, Stack, Typography, Divider } from '@mui/material';
import { useLocale, useTranslations } from 'next-intl';
import { AppButton, AppCard, AppLinearProgress, AppMetricValue, AppNumberInput } from '@/base/components/ui';
import { TRIP_CATEGORIES } from '@/base/constants';
import { formatCurrency } from '@/base/utils';
import type {
  ExpenseCategory,
  SetBudgetPayload,
  TripBudgetSummary,
} from '../types';



const CATEGORY_KEYS = TRIP_CATEGORIES;

export interface SetBudgetFormProps {
  summary: TripBudgetSummary | null;
  tripCurrency?: string;
  isLoading?: boolean;
  onSubmit: (payload: SetBudgetPayload) => void;
  formId: string;
}

const SetBudgetForm = ({
  summary,
  tripCurrency = 'VND',
  isLoading = false,
  onSubmit,
  formId,
}: SetBudgetFormProps) => {
  const tDialog = useTranslations('expense.dialog');
  const locale = useLocale();
  const tForm = useTranslations('expense.form');
  const tCat = useTranslations('expense.categories');

  const categories = useMemo(
    () =>
      CATEGORY_KEYS.map((key) => ({
        key,
        label: tCat(key),
      })),
    [tCat],
  );

  const [totalBudget, setTotalBudget] = useState(
    summary?.totalBudget !== undefined && summary?.totalBudget !== null
      ? String(summary.totalBudget)
      : '',
  );

  const initialCategoryLimits: Partial<Record<ExpenseCategory, string>> = {};
  if (summary?.categoryBreakdown) {
    summary.categoryBreakdown.forEach((item) => {
      if (item.limitAmount > 0) {
        initialCategoryLimits[item.category] = String(item.limitAmount);
      }
    });
  }

  const [categoryLimits, setCategoryLimits] = useState<
    Partial<Record<ExpenseCategory, string>>
  >(initialCategoryLimits);
  const [manualTotal, setManualTotal] = useState(Boolean(summary && summary.totalBudget > 0));

  useDialogDraft(() => ({ totalBudget, categoryLimits }));

  const [error, setError] = useState<string | undefined>();

  const handleCategoryChange = (key: ExpenseCategory, val: string) => {
    const updatedLimits: Partial<Record<ExpenseCategory, string>> = {
      ...categoryLimits,
      [key]: val,
    };
    setCategoryLimits(updatedLimits);

    const calculatedTotal = Object.values(updatedLimits).reduce<number>(
      (sum, limitVal) => {
        if (!limitVal) return sum;
        const n = Number(limitVal);
        return !isNaN(n) && n > 0 ? sum + n : sum;
      },
      0,
    );

    if (!manualTotal) setTotalBudget(calculatedTotal > 0 ? String(calculatedTotal) : '');
    if (error) setError(undefined);
  };

  const numericTotalBudget = useMemo(() => {
    if (!totalBudget || isNaN(Number(totalBudget))) return 0;
    return Math.max(0, Number(totalBudget));
  }, [totalBudget]);

  const allocatedTotal = useMemo(() => {
    return Object.values(categoryLimits).reduce<number>((sum, val) => {
      if (!val) return sum;
      const n = Number(val);
      return !isNaN(n) && n > 0 ? sum + n : sum;
    }, 0);
  }, [categoryLimits]);

  const remainingToAllocate = numericTotalBudget - allocatedTotal;
  const isOverAllocated = remainingToAllocate < 0;
  const diffAmount = Math.abs(remainingToAllocate);
  const allocatedRatio = numericTotalBudget > 0 ? allocatedTotal / numericTotalBudget : 0;
  const allocatedPercent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 }).format(allocatedRatio);
  const allocationTone = isOverAllocated ? 'error' : remainingToAllocate === 0 ? 'success' : 'primary';
  const allocationMessage = isOverAllocated
    ? tDialog('warningOverAllocated', { amount: formatCurrency(diffAmount, tripCurrency, locale) })
    : remainingToAllocate > 0
      ? tDialog('remainingUnallocated', { amount: formatCurrency(remainingToAllocate, tripCurrency, locale) })
      : tDialog('exactAllocated');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    if (isOverAllocated) {
      setError(allocationMessage);
      return;
    }
    if (
      totalBudget.trim() === '' ||
      isNaN(Number(totalBudget)) ||
      Number(totalBudget) < 0
    ) {
      setError(tForm('errors.totalBudgetRequired'));
      return;
    }

    const parsedLimits: Partial<Record<ExpenseCategory, number>> = {};
    CATEGORY_KEYS.forEach((key) => {
      const val = categoryLimits[key];
      if (val !== undefined && val.trim() !== '') {
        const num = Number(val);
        if (!isNaN(num) && num >= 0) {
          parsedLimits[key] = num;
        }
      } else if (initialCategoryLimits[key]) {
        parsedLimits[key] = 0;
      }
    });

    onSubmit({
      totalBudget: Number(totalBudget),
      currency: tripCurrency,
      categoryLimits: parsedLimits,
    });
  };

  return (
    <Box
      component="form"
      id={formId}
      onSubmit={handleSubmit}
      noValidate
      sx={financeFormSx}
    >
      <Stack spacing={1} sx={{ minWidth: 0 }}>
        <AppNumberInput
          emphasis="primary"
          size="small"
          label={tDialog('totalBudgetLabel')}
          placeholder="0"
          currencySuffix={tripCurrency}
          value={totalBudget}
          onChange={(e) => {
            setTotalBudget(e.target.value);
            setManualTotal(e.target.value.trim() !== '');
            if (error) setError(undefined);
          }}
          error={Boolean(error) || isOverAllocated}
          helperText={isOverAllocated ? undefined : error}
          disabled={isLoading}
        />

        {(numericTotalBudget > 0 || allocatedTotal > 0) && (
          <AppCard variant="outlined" sx={{ p: 1.25 }} contentSx={{ display: 'grid', gap: 0.75 }}>
            <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
              flexWrap: 'wrap', gap: 0.5, minWidth: 0 }}>
              <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>{tDialog('allocationStatus')}</Typography>
              {numericTotalBudget > 0 && (
                <AppMetricValue tone={allocationTone} sx={{ fontSize: 12 }}>{allocatedPercent}</AppMetricValue>
              )}
            </Box>
            <AppMetricValue tone={allocationTone} sx={{ fontSize: 16 }}>
              {formatCurrency(allocatedTotal, tripCurrency, locale)}
            </AppMetricValue>
            {numericTotalBudget > 0 && (
              <AppLinearProgress value={allocatedRatio * 100} height={4}
                barColor={`${allocationTone}.main`} aria-label={tDialog('allocationStatus')}
                aria-valuetext={allocatedPercent} />
            )}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 0.5 }}>
              <Typography role="status" sx={{ fontSize: 12, overflowWrap: 'anywhere',
                color: allocationTone === 'primary' ? 'text.secondary' : `${allocationTone}.main` }}>
                {allocationMessage}
              </Typography>
              {isOverAllocated && (
                <AppButton size="small" disabled={isLoading} intent="secondary" wrapLabel
                  onClick={() => { setTotalBudget(String(allocatedTotal)); setError(undefined); }}
                  sx={{ fontSize: 11, minHeight: 44, px: 1 }}>
                  {tDialog('syncTotalBudget')}
                </AppButton>
              )}
            </Box>
          </AppCard>
        )}
      </Stack>

      <Divider />

      <Typography
        sx={{
          fontSize: '13px',
          fontWeight: 600,
          color: 'text.primary',
        }}
      >
        {tDialog('categoryLimitsTitle')}
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1.5,
        }}
      >
        {categories.map((cat) => (
          <Box
            key={cat.key}
            sx={{
              flex: '1 1 calc(50% - 6px)',
              // Two columns when space permits; wrap on very narrow sheets.
              minWidth: 'min(148px, 100%)',
            }}
          >
            <AppNumberInput
              size="small"
              label={cat.label}
              disabled={isLoading}
              currencySuffix={tripCurrency}
              value={categoryLimits[cat.key] ?? ''}
              onChange={(e) => handleCategoryChange(cat.key, e.target.value)}
            />
          </Box>
        ))}
      </Box>

    </Box>
  );
};

export default SetBudgetForm;
