'use client';

import { Box, ButtonBase, Typography } from '@mui/material';
import { useLocale, useTranslations } from 'next-intl';
import { AppCategoryIcon } from '@/base/components/ui';
import { formatCurrency } from '@/base/utils';
import { useUserContext } from '@/features/user/context/UserContext';
import type { Expense } from '../types';

interface ExpenseMobileRowProps {
  expense: Expense;
  onViewDetail?: (expense: Expense) => void;
}

const ExpenseMobileRow = ({ expense, onViewDetail }: ExpenseMobileRowProps) => {
  const t = useTranslations('expense');
  const locale = useLocale();
  const { user } = useUserContext();
  const payer = user?.id != null && String(user.id) === String(expense.payerId)
    ? t('row.youPaid') : expense.payerName || '—';
  const metadata = [payer, expense.expenseTime.slice(11, 16)].filter(Boolean).join(' · ');

  return (
    <Box data-expense-row component={onViewDetail ? ButtonBase : 'div'}
      onClick={onViewDetail ? () => onViewDetail(expense) : undefined}
      sx={{
        display: 'flex', alignItems: 'center', gap: 1, width: '100%', minWidth: 0,
        boxSizing: 'border-box', minHeight: 60, px: 0, py: 1, textAlign: 'left', color: 'text.primary',
        borderRadius: 'var(--app-radius-small)',
        '&:hover': onViewDetail ? { bgcolor: 'action.hover' } : undefined,
        '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
      }}>
      <Box data-expense-category-icon sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        width: 36, height: 36, bgcolor: 'action.hover', borderRadius: 'var(--app-radius-control)' }}>
        <AppCategoryIcon category={expense.category} size={32} />
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ fontSize: 14, fontWeight: 600, lineHeight: 1.4, overflowWrap: 'anywhere' }}>
          {expense.title}
        </Typography>
        <Typography sx={{ fontSize: 12, color: 'text.secondary', lineHeight: 1.5, overflowWrap: 'anywhere' }}>
          {metadata}
        </Typography>
      </Box>
      <Typography sx={{ flex: '0 1 auto', maxWidth: '44%', minWidth: 0, fontSize: 14, fontWeight: 700,
        fontVariantNumeric: 'tabular-nums', textAlign: 'right', overflowWrap: 'anywhere' }}>
        {formatCurrency(expense.amount, expense.currency, locale)}
      </Typography>
    </Box>
  );
};

export default ExpenseMobileRow;
