import type { Theme } from '@mui/material/styles';

export { financeFormSx as expenseFormSx, financeFormPaperSx as expenseFormPaperSx } from '@/base/theme/finance-form';

export const expenseSelectedOptionSx = (theme: Theme) => {
  const palette = theme.vars?.palette ?? theme.palette;
  return {
    borderColor: palette.primary.main,
    backgroundColor: `color-mix(in srgb, ${palette.primary.main} 6%, ${palette.background.paper})`,
  };
};
