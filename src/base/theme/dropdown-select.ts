import type { SelectProps } from '@mui/material';
import { dropdownSelectedSurface } from './surfaces';

/** Compact dropdown rows shared by finance forms. */
export const compactDropdownMenuProps: NonNullable<SelectProps['MenuProps']> = {
  slotProps: {
    paper: {
      sx: { width: 240, maxWidth: 'calc(100vw - 32px)', borderRadius: 'var(--app-radius-control)', bgcolor: 'background.paper', backgroundImage: 'none' },
    },
    list: { sx: { p: 0.5 } },
  },
  sx: (theme) => {
    return {
      '& .MuiMenuItem-root': {
        minHeight: 36, px: 1, py: 0.5, gap: 1, fontSize: 13, lineHeight: 1.4,
        '&.Mui-selected, &.Mui-selected:hover, &.Mui-selected:active, &.Mui-selected.Mui-focusVisible': dropdownSelectedSurface(theme),
      },
    };
  },
};
