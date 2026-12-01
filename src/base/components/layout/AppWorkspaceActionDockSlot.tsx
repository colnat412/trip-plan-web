'use client';

import { useCallback } from 'react';
import { Box } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { useTranslations } from 'next-intl';
import { useAppNavigation } from '@/base/providers/AppNavigationProvider';
import { useMobileHeader } from '@/base/providers/AppMobileHeaderProvider';
import AppButton from '@/base/components/ui/AppButton';

const ACTION_LABELS = {
  '/plan': 'plan.addActivity',
  '/expenses': 'expense.addExpense',
  '/settlement': 'settlement.recordPayment',
} as const;

/** The page owns the action and permissions; the dock only supplies its location. */
export default function AppWorkspaceActionDockSlot() {
  const header = useMobileHeader();
  const { pathname } = useAppNavigation();
  const t = useTranslations();
  const register = header?.registerDockActionContainer;
  const attach = useCallback((element: HTMLDivElement | null) => register?.(element), [register]);
  if (!header?.active) return null;
  return <Box sx={{
    display: 'flex', flexShrink: 0, width: 56, height: 56,
    '&:has(> [data-dock-action-target]:not(:empty)) > [data-dock-action-placeholder]': { display: 'none' },
  }}>
    <Box data-dock-action-placeholder sx={{ display: 'flex' }}>
      <AppButton round intent="primary" aria-disabled="true" aria-busy="true"
        onClick={(event) => event.preventDefault()}
        aria-label={t(ACTION_LABELS[pathname as keyof typeof ACTION_LABELS] ?? 'loading.label')}
        sx={{ width: 56, minWidth: 56, minHeight: 56, px: 0, boxShadow: 'none' }}>
        <AddRoundedIcon sx={{ fontSize: 26 }} />
      </AppButton>
    </Box>
    <Box ref={attach} data-dock-action-target sx={{ display: 'flex', '&:empty': { display: 'none' } }} />
  </Box>;
}
