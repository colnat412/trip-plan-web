import type { CSSObject, Theme } from '@mui/material/styles';

/** Keep category identity while adapting ink and optional tint to the theme. */
export const categoryColors = (theme: Theme, color: string, background?: string): CSSObject => {
  const palette = theme.vars?.palette ?? theme.palette;
  return {
    color: `var(--app-selected-icon-color, ${color})`,
    ...(background && { backgroundColor: background }),
    ...theme.applyStyles('dark', {
      color: `var(--app-selected-icon-color, color-mix(in srgb, ${color} 35%, ${palette.text.primary}))`,
      ...(background && {
        backgroundColor: `color-mix(in srgb, ${color} 18%, ${palette.background.paper})`,
      }),
    }),
    '@media (forced-colors: active)': {
      color: 'inherit',
      ...(background && { backgroundColor: 'Canvas' }),
    },
  };
};
