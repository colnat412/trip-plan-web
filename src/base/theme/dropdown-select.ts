import type { SelectProps } from '@mui/material';

/** Compact dropdown rows shared by finance forms. */
export const compactDropdownMenuProps: NonNullable<SelectProps['MenuProps']> = {
  slotProps: {
    paper: {
      sx: { width: 240, maxWidth: 'calc(100vw - 32px)', borderRadius: 'var(--app-radius-control)', bgcolor: 'background.paper', backgroundImage: 'none' },
    },
    list: { sx: { p: 0.5 } },
  },
  sx: (theme) => {
    const palette = theme.vars?.palette ?? theme.palette;
    const selected = `color-mix(in srgb, ${palette.primary.main} 10%, ${palette.background.paper})`;
    return {
      '& .MuiMenuItem-root': {
        minHeight: 36, px: 1, py: 0.5, gap: 1, fontSize: 13, lineHeight: 1.4,
        '&.Mui-selected, &.Mui-selected:hover, &.Mui-selected:active, &.Mui-selected.Mui-focusVisible': {
          bgcolor: selected, color: palette.text.primary, backgroundImage: 'none', fontWeight: 600,
          '& .MuiSvgIcon-root': { color: palette.primary.main },
          '@media (forced-colors: active)': { bgcolor: 'Highlight', color: 'HighlightText', '& .MuiSvgIcon-root': { color: 'HighlightText' } },
        },
      },
    };
  },
};
