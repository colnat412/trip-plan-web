'use client';

import React from 'react';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { useTranslations } from 'next-intl';

import { AppButton, AppCard, AppEmptyState } from '@/base/components/ui';

export interface PlanEmptyStateProps {
  onAddActivity?: () => void;
  readOnly?: boolean;
}

const PlanEmptyState = ({
  onAddActivity,
  readOnly = false,
}: PlanEmptyStateProps) => {
  const t = useTranslations('plan');

  return (
    <AppCard component="section" sx={{ p: { xs: 2, md: 3 }, borderRadius: 'var(--app-radius-card)' }}>
      <AppEmptyState
        icon={<CalendarTodayOutlinedIcon />}
        title={t('emptyActivities')}
        action={!readOnly && onAddActivity ? (
        <AppButton
          intent="primary"
          size="medium"
          startIcon={<AddRoundedIcon />}
          onClick={onAddActivity}
        >
          {t('addFirstActivity')}
        </AppButton>
        ) : undefined}
      />
    </AppCard>
  );
};

export default PlanEmptyState;
