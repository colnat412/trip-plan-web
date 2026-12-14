'use client';

import { useId } from 'react';
import { Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AppButton, AppCategoryIcon } from '@/base/components/ui';
import { TRIP_CATEGORIES } from '@/base/constants';
import type { ExpenseCategory } from '../types';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';

interface ExpenseCategoryPickerProps {
  value: ExpenseCategory;
  onChange: (value: ExpenseCategory) => void;
  disabled?: boolean;
}

const ExpenseCategoryPicker = ({ value, onChange, disabled = false }: ExpenseCategoryPickerProps) => {
  const id = useId();
  const t = useTranslations('expense');
  return (
    <Stack spacing={0.75} role="group" aria-labelledby={id}>
      <Typography id={id} component="h3" sx={{ fontSize: '13px', fontWeight: 500 }}>
        {t('form.categoryLabel')} <span aria-hidden="true">*</span>
      </Typography>
      <Stack direction="row" useFlexGap sx={{ flexWrap: 'nowrap', overflowX: 'auto', py: 0.25, gap: 1, alignItems: 'stretch', overscrollBehaviorX: 'contain' }}>
        {TRIP_CATEGORIES.map(category => (
          <AppButton key={category} type="button" intent="secondary" size="small"
            aria-pressed={value === category} disabled={disabled} onClick={() => onChange(category)}
            endIcon={value === category ? <CheckRoundedIcon fontSize="small" /> : undefined}
            startIcon={<AppCategoryIcon category={category} size={18} bare />}
            sx={(theme) => {
              const palette = theme.vars?.palette ?? theme.palette;
              const selected = value === category;
              return {
                flex: '0 0 auto',
                minWidth: 0, minHeight: 36, px: 1.25, py: 0.5, gap: 0.75,
                justifyContent: 'flex-start', fontSize: '13px', lineHeight: 1.4,
                '& .MuiButton-startIcon': { m: 0, flexShrink: 0 },
                borderColor: selected ? palette.primary.main : palette.divider,
                color: palette.text.primary,
                '& .MuiButton-endIcon': { color: palette.primary.main },
                backgroundColor: selected
                  ? `color-mix(in srgb, ${palette.primary.main} 6%, ${palette.background.paper})`
                  : palette.background.paper,
                '&:hover': {
                  borderColor: palette.primary.main,
                  backgroundColor: `color-mix(in srgb, ${palette.primary.main} ${selected ? 10 : 5}%, ${palette.background.paper})`,
                },
                '&.Mui-disabled .MuiSvgIcon-root': { color: palette.action.disabled },
                '@media (forced-colors: active)': {
                  backgroundColor: selected ? 'Highlight' : 'Canvas',
                  color: selected ? 'HighlightText' : 'CanvasText',
                },
              };
            }}>
            <Typography component="span" noWrap title={t(`categories.${category}`)}
              sx={{ minWidth: 0, fontSize: 'inherit', fontWeight: 'inherit', lineHeight: 'inherit' }}>
              {t(`categories.${category}`)}
            </Typography>
          </AppButton>
        ))}
      </Stack>
    </Stack>
  );
};

export default ExpenseCategoryPicker;
